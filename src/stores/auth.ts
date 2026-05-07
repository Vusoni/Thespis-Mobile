import { identify } from '@/lib/analytics';
import { isMockMode } from '@/lib/env';
import { supabase } from '@/lib/supabase';
import type { Session, User } from '@supabase/supabase-js';
import { create } from 'zustand';

type AuthState = {
  session: Session | null;
  user: User | null;
  isReady: boolean;
  hydrate: () => Promise<void>;
  mockSignIn: (email: string) => void;
  signOut: () => Promise<void>;
};

export const useAuth = create<AuthState>((set) => ({
  session: null,
  user: null,
  isReady: false,
  hydrate: async () => {
    if (isMockMode) {
      // No backend to ask. Start signed-out and let the user tap through sign-in.
      set({ isReady: true });
      return;
    }
    const { data } = await supabase.auth.getSession();
    set({ session: data.session, user: data.session?.user ?? null, isReady: true });

    supabase.auth.onAuthStateChange((_event, session) => {
      set({ session, user: session?.user ?? null });
      if (session?.user) identify(session.user.id);
    });
  },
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
    set({ session: fakeSession, user: fakeUser });
  },
  signOut: async () => {
    if (!isMockMode) await supabase.auth.signOut();
    set({ session: null, user: null });
  },
}));
