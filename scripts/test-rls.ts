/**
 * RLS smoke test. Run via: pnpm tsx scripts/test-rls.ts
 *
 * Verifies that an anonymous client cannot read user-owned tables and
 * cannot write to content tables. Exits 0 on success, 1 on any leak.
 */
import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
if (!url || !anonKey) {
  console.error('Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY');
  process.exit(1);
}

const anon = createClient(url, anonKey);
const failures: string[] = [];

async function expectReadable(label: string, table: 'cities' | 'editorial_picks') {
  const { data } = await anon.from(table).select('id');
  if (!data) failures.push(`${label}: expected readable, got nothing`);
  else console.info(`✓ ${label} (${data.length} rows)`);
}

async function expectEmpty(label: string, table: 'users' | 'user_show_logs') {
  const { data } = await anon.from(table).select('id');
  if (data && data.length > 0) failures.push(`${label}: leaked ${data.length} rows`);
  else console.info(`✓ ${label}`);
}

async function expectInsertBlocked(label: string) {
  const { error } = await anon.from('shows').insert({
    venue_id: '00000000-0000-0000-0000-000000000000',
    slug: 'rls-probe',
    title_pl: 'RLS probe',
  });
  if (!error) failures.push(`${label}: insert allowed when it should not be`);
  else console.info(`✓ ${label}`);
}

async function main() {
  await expectReadable('anon can read cities', 'cities');
  await expectReadable('anon can read editorial_picks', 'editorial_picks');
  await expectEmpty('anon cannot read users', 'users');
  await expectEmpty('anon cannot read user_show_logs', 'user_show_logs');
  await expectInsertBlocked('anon cannot insert into shows');

  if (failures.length) {
    console.error('\n❌ RLS check failed:');
    for (const f of failures) console.error(`  - ${f}`);
    process.exit(1);
  }
  console.info('\n✅ RLS check passed');
}

main();
