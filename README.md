# Thespis

Letterboxd for Polish theatre. Curation + post-show identity for Warsaw, then the rest of Poland.

This is the mobile MVP — Expo + Supabase, iOS-first.

## Status

**Day 1 (2026-05-06):** scaffold, design system, This Week feed with mock data, sign-in screen wired (mock submit), tabs nav, observability stubs, GitHub Actions CI. Real Supabase wiring deferred to session 2.

## Stack

| Layer        | Choice                                      |
|--------------|---------------------------------------------|
| Mobile       | Expo SDK 55, Expo Router, RN 0.81, New Arch |
| State        | Zustand (client) + TanStack Query (server)  |
| Styling      | NativeWind 4 + Fraunces / Inter             |
| Backend      | Supabase (Postgres + Auth + Edge), pending  |
| Tooling      | Biome, TypeScript strict, pnpm              |
| Build / OTA  | EAS Build / Submit / Update                 |
| Obs          | Sentry + PostHog (EU cloud) — stubbed Day 1 |

## Setup

```bash
pnpm install
cp .env.example .env.local        # fill in real values when Supabase is wired
pnpm ios                          # boot sim
```

## Scripts

| Command            | Purpose                                |
|--------------------|----------------------------------------|
| `pnpm dev`         | Metro + Expo dev server                |
| `pnpm ios`         | Boot iOS simulator                     |
| `pnpm android`     | Boot Android emulator                  |
| `pnpm typecheck`   | `tsc --noEmit`                         |
| `pnpm lint`        | `biome check .`                        |
| `pnpm format`      | `biome format --write .`               |
| `pnpm gen:types`   | Regenerate Supabase TS types           |

## Layout

```
app/                  # Expo Router screens
  (auth)/             # signed-out group: sign-in, magic-link
  (tabs)/             # signed-in group: index (This Week), browse, me
  show/[id].tsx       # show detail (modal)
src/
  components/ui/      # Text, Button, Screen
  components/domain/  # ShowCard
  features/shows/     # queries, mock data
  lib/                # supabase, env, sentry, analytics, i18n
  stores/             # auth (Zustand)
  theme/              # tokens (single source of truth)
  types/              # supabase generated types
supabase/
  migrations/         # 0001_init.sql ready to push
  seed/               # Warsaw + 3 shows + 3 picks
scripts/
  test-rls.ts         # anon-can't-read-user-tables smoke test
```

## Mock mode

When `EXPO_PUBLIC_SUPABASE_URL` is unset, the app boots in **mock mode**:

- The This Week feed reads 3 hardcoded picks from `src/features/shows/mockData.ts`.
- Sign-in skips the magic-link round-trip and sets a fake session.
- A `[env] Mock mode…` line prints to the dev console.

Wire real Supabase by filling `.env.local` from `.env.example`. No code changes needed.

## What's next (session 2)

- Rename the auto-created Supabase project (`vusoni.contact@gmail.com's Project`) under Vusoni inc. to **`thespis`**, or pause one of `Finance` / `Portfolio` to free a free-tier slot.
- `supabase link --project-ref <ref>` + `supabase db push` to apply `0001_init.sql`.
- Run `psql ... < supabase/seed/seed.sql` (or paste in the SQL editor).
- Add real magic-link redirect under iOS deep-linking (universal links, eventually).
- Apple Sign-In wiring (needs Apple Developer team ID).
- Onboarding screens (city / genres / seen).
- Push notifications + Thursday weekly digest cron via `pg_cron` + Edge Function.

## Risks worth tracking

- **Supabase free-tier email rate-limits.** Swap to Resend SMTP before any real user testing.
- **Apple Developer enrollment** is the blocker for TestFlight + push + Apple Sign-In. Start it now.
- **Mock mode is intentionally visible** in dev. Don't ship a build to TestFlight without env vars wired.

## License

Private. Do not redistribute.
