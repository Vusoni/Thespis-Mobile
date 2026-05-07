import { env } from '@/lib/env';

/**
 * Sentry stub. Real wiring happens once `EXPO_PUBLIC_SENTRY_DSN` is provided.
 * Until then we no-op so the app boots cleanly without observability accounts.
 *
 * To enable: install `@sentry/react-native`, replace the body of `init()` with
 * Sentry.init({ dsn: env.sentry.dsn, ... }) and uncomment imports.
 */

export function init(): void {
  if (!env.sentry.dsn) return;
  // Sentry.init({ dsn: env.sentry.dsn, tracesSampleRate: 0.1 });
}

export function captureException(error: unknown): void {
  if (!env.sentry.dsn) {
    console.error('[sentry stub]', error);
    return;
  }
  // Sentry.captureException(error);
}
