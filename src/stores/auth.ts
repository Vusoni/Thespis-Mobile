import { identify } from '@/lib/analytics';
import { isMockMode } from '@/lib/env';
import { supabase } from '@/lib/supabase';
import type { Session, User } from '@supabase/supabase-js';
import { create } from 'zustand';

/**
 * Authenticated user shape. `session` + `user` come from Supabase auth;
 * `profile` is the row in the `public.users` table (extended in migration
 * 0002 with bio/avatar_url/interests/etc). Hand-written until generated
 * types catch up — run `npm run gen:types` after applying 0002 to refresh.
 */
export type Profile = {
  id: string;
  username: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  city_id: string | null;
  birth_year: number | null;
  interests: string[] | null;
  is_premium: boolean;
  premium_until: string | null;
  push_token: string | null;
  locale: string;
  onboarded_at: string | null;
  created_at: string;
  updated_at: string;
};

type AuthState = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  isReady: boolean;
  hydrate: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  setProfile: (profile: Profile | null) => void;
  mockSignIn: (email: string) => void;
  signOut: () => Promise<void>;
};

async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase.from('users').select('*').eq('id', userId).maybeSingle();
  if (error) {
    console.warn('[auth] failed to fetch profile', error.message);
    return null;
  }
  // Generated Database type still reflects schema v1 until gen:types is re-run.
  return (data as unknown as Profile | null) ?? null;
}

export const useAuth = create<AuthState>((set, get) => ({
  session: null,
  user: null,
  profile: null,
  isReady: false,
  hydrate: async () => {
    if (isMockMode) {
      // Day-1 demo flow: start signed-out; AuthGate routes to welcome.
      set({ isReady: true });
      return;
    }
    const { data } = await supabase.auth.getSession();
    const session = data.session;
    const user = session?.user ?? null;
    const profile = user ? await fetchProfile(user.id) : null;
    set({ session, user, profile, isReady: true });

    supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      const nextUser = nextSession?.user ?? null;
      set({ session: nextSession, user: nextUser });
      if (nextUser) {
        identify(nextUser.id);
        const nextProfile = await fetchProfile(nextUser.id);
        set({ profile: nextProfile });
      } else {
        set({ profile: null });
      }
    });
  },
  refreshProfile: async () => {
    const userId = get().user?.id;
    if (!userId) return;
    const profile = await fetchProfile(userId);
    set({ profile });
  },
  setProfile: (profile) => set({ profile }),
  mockSignIn: (email: string) => {
    const fakeUser = { id: 'mock-user-id', email } as User;
    const fakeSession = {
      user: fakeUser,
      access_token: 'mock',
      refresh_token: 'mock',
      token_type: 'bearer',
      expires_in: 3600,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
    } as unknown as Session;
    set({ session: fakeSession, user: fakeUser, profile: null });
  },
  signOut: async () => {
    if (!isMockMode) await supabase.auth.signOut();
    set({ session: null, user: null, profile: null });
  },
}));
