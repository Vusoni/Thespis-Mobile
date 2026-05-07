import { isMockMode } from '@/lib/env';
import { supabase } from '@/lib/supabase';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';
import { MOCK_PICKS } from './mockData';

dayjs.extend(isoWeek);

export type EditorialPickRow = {
  id: string;
  pitch_pl: string;
  for_you_if_pl: string | null;
  sort_order: number;
  show: {
    id: string;
    title_pl: string;
    image_url: string | null;
    hero_blurhash: string | null;
    venue: { name: string } | null;
  };
  next_performance: { starts_at: string } | null;
};

export function currentWeekStart(): string {
  return dayjs().startOf('isoWeek').format('YYYY-MM-DD');
}

async function fetchEditorialPicks(citySlug: string, weekStart: string) {
  if (isMockMode) {
    // Simulate a brief network hop so the loading skeleton is visible.
    await new Promise((r) => setTimeout(r, 250));
    return MOCK_PICKS;
  }

  const { data: city, error: cityErr } = await supabase
    .from('cities')
    .select('id')
    .eq('slug', citySlug)
    .single();
  if (cityErr) throw cityErr;

  const { data, error } = await supabase
    .from('editorial_picks')
    .select(
      `
      id,
      pitch_pl,
      for_you_if_pl,
      sort_order,
      show:shows (
        id,
        title_pl,
        image_url,
        hero_blurhash,
        venue:venues ( name )
      )
    `,
    )
    .eq('city_id', city.id)
    .eq('week_start', weekStart)
    .order('sort_order', { ascending: true });
  if (error) throw error;

  return (data ?? []) as unknown as EditorialPickRow[];
}

export function useEditorialPicks(citySlug = 'warszawa') {
  const weekStart = currentWeekStart();
  return useQuery({
    queryKey: ['editorial_picks', citySlug, weekStart],
    queryFn: () => fetchEditorialPicks(citySlug, weekStart),
    staleTime: 5 * 60 * 1000,
  });
}
