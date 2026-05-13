import { supabase } from './supabase';

/** Columns mutable from onboarding / profile settings. */
export type ProfileUpdate = Partial<{
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  city_id: string | null;
  interests: string[] | null;
  birth_year: number | null;
  onboarded_at: string | null;
}>;

/**
 * Wraps `supabase.from('users').update()` so the type cast required while
 * generated types still reflect schema v1 (see migration 0002) lives in
 * exactly one place. After `npm run gen:types` re-runs against v2 this
 * helper can lose its cast.
 */
export async function updateProfile(
  userId: string,
  patch: ProfileUpdate,
): Promise<{ error: { message: string } | null }> {
  const client = supabase as unknown as {
    from: (t: string) => {
      update: (p: ProfileUpdate) => {
        eq: (col: string, v: string) => Promise<{ error: { message: string } | null }>;
      };
    };
  };
  const { error } = await client.from('users').update(patch).eq('id', userId);
  return { error };
}
