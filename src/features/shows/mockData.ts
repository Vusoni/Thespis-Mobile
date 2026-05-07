import type { EditorialPickRow } from './queries';

/**
 * Day-1 fixtures for the This Week feed. Mirrors the shape returned by the
 * Supabase query in queries.ts so swapping to real data changes nothing
 * downstream. Delete this module once Supabase is wired up and `isMockMode`
 * goes away.
 */
export const MOCK_PICKS: EditorialPickRow[] = [
  {
    id: 'mock-pick-1',
    pitch_pl:
      'Kleczewska bierze Prusa za rękę i prowadzi go w 2026. Spektakl, który długo zostaje pod skórą.',
    for_you_if_pl: 'lubisz, gdy klasyka rozmawia z teraźniejszością bez zadyszki',
    sort_order: 1,
    show: {
      id: 'mock-show-1',
      title_pl: 'Lalka',
      image_url:
        'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80',
      hero_blurhash: 'L9I~6YRj^*WC~qWV-;j[xtj?j[fk',
      venue: { name: 'Teatr Powszechny' },
    },
    next_performance: {
      starts_at: getUpcomingDay(5, 19).toISOString(),
    },
  },
  {
    id: 'mock-pick-2',
    pitch_pl:
      'Najmocniejszy debiut sezonu. Tylko 90 minut, ale wychodzisz z pytaniami na cały weekend.',
    for_you_if_pl: 'wolisz teatr, który zostawia cię z pytaniami niż z odpowiedziami',
    sort_order: 2,
    show: {
      id: 'mock-show-2',
      title_pl: 'Apokalipsa, teraz',
      image_url:
        'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80',
      hero_blurhash: 'L8DSF8M{00xu~qj[D%ay9F4nIUog',
      venue: { name: 'TR Warszawa' },
    },
    next_performance: {
      starts_at: getUpcomingDay(4, 20).toISOString(),
    },
  },
  {
    id: 'mock-pick-3',
    pitch_pl: 'Cisza, oddech, Czechow. Spektakl o tym, jak życie ucieka, kiedy nikt nie patrzy.',
    for_you_if_pl: 'masz czas i ochotę dać się porwać dłuższej, kameralnej narracji',
    sort_order: 3,
    show: {
      id: 'mock-show-3',
      title_pl: 'Wujaszek Wania',
      image_url:
        'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80',
      hero_blurhash: 'LCD]o+IU01~q-;t79FRP-;t79FRP',
      venue: { name: 'Teatr Współczesny' },
    },
    next_performance: {
      starts_at: getUpcomingDay(6, 19).toISOString(),
    },
  },
];

function getUpcomingDay(dayOffset: number, hour: number): Date {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, 30, 0, 0);
  return d;
}
