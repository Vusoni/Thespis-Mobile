import { env } from '@/lib/env';

/**
 * PostHog stub. Real wiring happens once `EXPO_PUBLIC_POSTHOG_KEY` is provided.
 *
 * To enable: install `posthog-react-native`, instantiate a PostHog client with
 * env.posthog.key + host, and proxy track/identify to it.
 */

type Props = Record<string, string | number | boolean | null>;

export function track(event: string, props?: Props): void {
  if (!env.posthog.key) {
    if (__DEV__) console.info('[analytics stub]', event, props ?? {});
    return;
  }
  // posthog.capture(event, props);
}

export function identify(_userId: string, _traits?: Props): void {
  if (!env.posthog.key) return;
  // posthog.identify(userId, traits);
}
