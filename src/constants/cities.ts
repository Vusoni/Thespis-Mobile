/**
 * Supported Polish cities (MVP launch set). `id` is the canonical slug stored
 * in `users.city_id` (joined via `cities.slug`). `ticketmasterCity` is the
 * `city` query param used in the Ticketmaster Discovery API.
 */

export type CityId = 'warsaw' | 'krakow' | 'poznan' | 'gdansk' | 'katowice';

export type City = {
  id: CityId;
  label: string;
  ticketmasterCity: string;
};

export const CITIES: readonly City[] = [
  { id: 'warsaw', label: 'Warszawa', ticketmasterCity: 'Warsaw' },
  { id: 'krakow', label: 'Kraków', ticketmasterCity: 'Krakow' },
  { id: 'poznan', label: 'Poznań', ticketmasterCity: 'Poznan' },
  { id: 'gdansk', label: 'Trójmiasto', ticketmasterCity: 'Gdansk' },
  { id: 'katowice', label: 'Śląsk', ticketmasterCity: 'Katowice' },
] as const;

export const DEFAULT_CITY: CityId = 'warsaw';

export const CITY_BY_ID = Object.fromEntries(CITIES.map((c) => [c.id, c])) as Record<CityId, City>;
