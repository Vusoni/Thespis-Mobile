-- Day-1 seed: Warsaw + 2 venues + 3 shows + 3 picks for the current ISO week.
-- Idempotent — safe to re-run.

insert into cities (slug, name_pl, country_code, timezone)
values ('warszawa', 'Warszawa', 'PL', 'Europe/Warsaw')
on conflict (slug) do nothing;

with city as (select id from cities where slug = 'warszawa')
insert into venues (city_id, slug, name, address, website_url)
select city.id, v.slug, v.name, v.address, v.url from city,
(values
  ('powszechny', 'Teatr Powszechny', 'ul. Jana Zamoyskiego 20, Warszawa', 'https://powszechny.com'),
  ('wspolczesny', 'Teatr Współczesny', 'ul. Mokotowska 13, Warszawa', 'https://wspolczesny.pl'),
  ('rozmaitosci', 'TR Warszawa', 'ul. Marszałkowska 8, Warszawa', 'https://trwarszawa.pl')
) as v(slug, name, address, url)
on conflict (city_id, slug) do nothing;

with v as (select slug, id from venues)
insert into shows (
  venue_id, slug, title_pl, synopsis_pl, director, genre, duration_min,
  image_url, hero_blurhash, external_ticket_url
)
select
  v.id, s.slug, s.title, s.synopsis, s.director, s.genre, s.duration,
  s.image, s.blur, s.url
from v, (values
  ('powszechny', 'lalka-2026',
    'Lalka',
    'Adaptacja Prusa w reżyserii młodego pokolenia — Wokulski jako figura współczesnej tęsknoty.',
    'Maja Kleczewska',
    array['dramat','klasyka']::text[], 165,
    'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80',
    'L9I~6YRj^*WC~qWV-;j[xtj?j[fk', 'https://powszechny.com/lalka'),
  ('wspolczesny', 'wujaszek-wania-2026',
    'Wujaszek Wania',
    'Czechow w wersji intymnej — niewielka obsada, długie pauzy, ostatnie lato w starym domu.',
    'Krzysztof Warlikowski',
    array['dramat','klasyka']::text[], 140,
    'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80',
    'LCD]o+IU01~q-;t79FRP-;t79FRP', 'https://wspolczesny.pl/wania'),
  ('rozmaitosci', 'apokalipsa-now-2026',
    'Apokalipsa, teraz',
    'Kolektywna produkcja TR Warszawa — 90 minut, jedna scena, świat w stanie krytycznym.',
    'Anna Smolar',
    array['eksperyment','dramat']::text[], 90,
    'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80',
    'L8DSF8M{00xu~qj[D%ay9F4nIUog', 'https://trwarszawa.pl/apokalipsa')
) as s(venue_slug, slug, title, synopsis, director, genre, duration, image, blur, url)
where v.slug = s.venue_slug
on conflict (venue_id, slug) do nothing;

-- Performances: one upcoming weekend slot per show.
with s as (select id, slug from shows)
insert into performances (show_id, starts_at, price_min_pln, price_max_pln)
select s.id, p.starts_at, p.min_p, p.max_p from s,
(values
  ('lalka-2026',           (date_trunc('week', now()) + interval '5 days 19 hours')::timestamptz, 50, 120),
  ('wujaszek-wania-2026',  (date_trunc('week', now()) + interval '6 days 19 hours 30 minutes')::timestamptz, 60, 140),
  ('apokalipsa-now-2026',  (date_trunc('week', now()) + interval '4 days 20 hours')::timestamptz, 45, 90)
) as p(slug, starts_at, min_p, max_p)
where s.slug = p.slug;

-- Editorial picks for the current ISO week, Warsaw.
with city as (select id from cities where slug = 'warszawa'),
     s as (select id, slug from shows)
insert into editorial_picks (
  show_id, city_id, week_start, pitch_pl, for_you_if_pl, sort_order
)
select s.id, city.id, date_trunc('week', current_date)::date,
       p.pitch, p.for_you_if, p.sort_order
from city, s, (values
  ('lalka-2026',
    'Kleczewska bierze Prusa za rękę i prowadzi go w 2026. Spektakl, który długo zostaje pod skórą.',
    'lubisz, gdy klasyka rozmawia z teraźniejszością bez zadyszki', 1),
  ('apokalipsa-now-2026',
    'Najmocniejszy debiut sezonu. Tylko 90 minut, ale wychodzisz z pytaniami na cały weekend.',
    'wolisz teatr który zostawia cię z pytaniami niż z odpowiedziami', 2),
  ('wujaszek-wania-2026',
    'Cisza, oddech, Czechow. Spektakl o tym, jak życie ucieka, kiedy nikt nie patrzy.',
    'masz czas i ochotę dać się porwać dłuższej, kameralnej narracji', 3)
) as p(slug, pitch, for_you_if, sort_order)
where s.slug = p.slug
on conflict (show_id, city_id, week_start) do nothing;
