-- Foundation seed: the five MVP-launch Polish cities.
-- Venues + events are populated from the Ticketmaster Discovery API
-- (see /lib/ticketmaster.ts in a future phase), not seeded here.
-- Idempotent — safe to re-run.

insert into cities (slug, name_pl, name_en, country_code, timezone) values
  ('warsaw',   'Warszawa',   'Warsaw',    'PL', 'Europe/Warsaw'),
  ('krakow',   'Kraków',     'Krakow',    'PL', 'Europe/Warsaw'),
  ('poznan',   'Poznań',     'Poznan',    'PL', 'Europe/Warsaw'),
  ('gdansk',   'Trójmiasto', 'Tri-City',  'PL', 'Europe/Warsaw'),
  ('katowice', 'Śląsk',      'Silesia',   'PL', 'Europe/Warsaw')
on conflict (slug) do nothing;
