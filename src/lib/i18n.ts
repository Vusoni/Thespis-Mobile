import pl from '@/locales/pl.json';

type Dict = typeof pl;
type Key = keyof Dict;

/**
 * Tiny i18n. Polish-only for MVP; structure is here so we can add a second
 * locale later by swapping the dict and adding a runtime selector.
 */
export function t(key: Key, vars?: Record<string, string | number>): string {
  const raw = pl[key];
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_match, name: string) => {
    const v = vars[name];
    return v === undefined ? `{${name}}` : String(v);
  });
}
