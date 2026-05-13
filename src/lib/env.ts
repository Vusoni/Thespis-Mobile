/**
 * Centralised access to EXPO_PUBLIC_* env vars.
 *
 * Day-1 runs without a real Supabase project — when SUPABASE_URL / ANON_KEY
 * are missing, `isMockMode` flips on and queries fall back to local fixtures.
 * Set both env vars in `.env.local` to use real data.
 */

function optional(value: string | undefined): string | null {
  return value && value.length > 0 ? value : null;
}

const supabaseUrl = optional(process.env.EXPO_PUBLIC_SUPABASE_URL);
const supabaseAnonKey = optional(process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY);

export const isMockMode = !supabaseUrl || !supabaseAnonKey;

if (isMockMode && __DEV__) {
  console.info(
    '[env] Mock mode — Supabase env vars not set. Set EXPO_PUBLIC_SUPABASE_URL + EXPO_PUBLIC_SUPABASE_ANON_KEY in .env.local to use real data.',
  );
}

export const env = {
  supabase: {
    // In mock mode these are dummy values just so createClient() doesn't throw.
    // No real network calls happen because queries fall back to fixtures.
    url: supabaseUrl ?? 'http://localhost:54321',
    anonKey: supabaseAnonKey ?? 'mock-anon-key',
  },
  sentry: {
    dsn: optional(process.env.EXPO_PUBLIC_SENTRY_DSN),
  },
  posthog: {
    key: optional(process.env.EXPO_PUBLIC_POSTHOG_KEY),
    host: process.env.EXPO_PUBLIC_POSTHOG_HOST ?? 'https://eu.i.posthog.com',
  },
  ticketmaster: {
    apiKey: optional(process.env.EXPO_PUBLIC_TICKETMASTER_KEY),
  },
  revenuecat: {
    apiKey: optional(process.env.EXPO_PUBLIC_REVENUECAT_KEY),
  },
};
