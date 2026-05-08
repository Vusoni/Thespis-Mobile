-- Thespis schema v1
-- Editorial-curated content (cities, venues, shows, performances, picks) is
-- world-readable. User data (users, status, logs) is owner-only via RLS.

create extension if not exists "uuid-ossp";

-- ─── content tables ──────────────────────────────────────────────────────────

create table cities (
  id           uuid primary key default uuid_generate_v4(),
  slug         text not null unique,
  name_pl      text not null,
  name_en      text,
  country_code text not null,
  timezone     text not null
);

create table venues (
  id          uuid primary key default uuid_generate_v4(),
  city_id     uuid not null references cities(id) on delete cascade,
  slug        text not null,
  name        text not null,
  address     text,
  lat         numeric(9,6),
  lng         numeric(9,6),
  website_url text,
  image_url   text,
  unique (city_id, slug)
);
create index venues_city_idx on venues(city_id);

-- Allowed genres — keep in sync with onboarding.
create table show_genres (
  slug text primary key
);
insert into show_genres(slug) values
  ('dramat'), ('komedia'), ('musical'), ('taniec'),
  ('opera'), ('eksperyment'), ('dzieciecy'), ('klasyka');

create table shows (
  id                  uuid primary key default uuid_generate_v4(),
  venue_id            uuid not null references venues(id) on delete cascade,
  slug                text not null,
  title_pl            text not null,
  title_en            text,
  synopsis_pl         text,
  director            text,
  cast_members        text[],
  genre               text[] not null default '{}',
  duration_min        int,
  language            text not null default 'pl',
  surtitles           text[],
  age_rating          text,
  image_url           text,
  hero_blurhash       text,
  external_ticket_url text,
  external_info_url   text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  unique (venue_id, slug)
);
create index shows_venue_idx on shows(venue_id);

-- Validate genre slugs against show_genres (CHECK can't use subqueries).
create or replace function check_show_genre_valid() returns trigger as $$
begin
  if new.genre is not null
     and not (new.genre <@ (select array_agg(slug) from show_genres)) then
    raise exception 'invalid genre slug in %; must come from show_genres', new.genre;
  end if;
  return new;
end;
$$ language plpgsql;

create trigger shows_genre_valid_check
  before insert or update on shows
  for each row execute procedure check_show_genre_valid();

create table performances (
  id            uuid primary key default uuid_generate_v4(),
  show_id       uuid not null references shows(id) on delete cascade,
  starts_at     timestamptz not null,
  price_min_pln int,
  price_max_pln int,
  sold_out      boolean not null default false,
  external_url  text
);
create index performances_show_idx on performances(show_id);
create index performances_starts_at_idx on performances(starts_at);

create table editorial_picks (
  id              uuid primary key default uuid_generate_v4(),
  show_id         uuid not null references shows(id) on delete cascade,
  city_id         uuid not null references cities(id) on delete cascade,
  week_start      date not null,
  pitch_pl        text not null check (char_length(pitch_pl) <= 200),
  for_you_if_pl   text check (char_length(for_you_if_pl) <= 120),
  critic_blurbs   jsonb,
  sort_order      int not null default 0,
  published_at    timestamptz not null default now(),
  unique (show_id, city_id, week_start)
);
create index editorial_picks_lookup on editorial_picks(city_id, week_start, sort_order);

-- ─── user tables ─────────────────────────────────────────────────────────────

create table users (
  id            uuid primary key references auth.users(id) on delete cascade,
  display_name  text,
  city_id       uuid references cities(id),
  genres_liked  text[],
  onboarded_at  timestamptz,
  push_token    text,
  locale        text not null default 'pl',
  created_at    timestamptz not null default now()
);

-- Auto-create a profile row on signup.
create or replace function handle_new_user() returns trigger as $$
begin
  insert into public.users (id, locale) values (new.id, 'pl');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

create table user_show_status (
  user_id    uuid not null references users(id) on delete cascade,
  show_id    uuid not null references shows(id) on delete cascade,
  status     text not null check (status in ('want', 'seen')),
  created_at timestamptz not null default now(),
  primary key (user_id, show_id)
);

create table user_show_logs (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null references users(id) on delete cascade,
  show_id         uuid not null references shows(id) on delete cascade,
  performance_id  uuid references performances(id) on delete set null,
  rating          int not null check (rating between 1 and 5),
  note            text check (char_length(note) <= 280),
  created_at      timestamptz not null default now()
);
create index user_show_logs_user_idx on user_show_logs(user_id, created_at desc);

-- ─── updated_at triggers ─────────────────────────────────────────────────────

create or replace function set_updated_at() returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger shows_set_updated_at
  before update on shows
  for each row execute procedure set_updated_at();

-- ─── RLS ─────────────────────────────────────────────────────────────────────

alter table cities          enable row level security;
alter table venues          enable row level security;
alter table shows           enable row level security;
alter table performances    enable row level security;
alter table editorial_picks enable row level security;
alter table users           enable row level security;
alter table user_show_status enable row level security;
alter table user_show_logs  enable row level security;
alter table show_genres     enable row level security;

-- public read on content
create policy "content readable by anyone" on cities          for select using (true);
create policy "content readable by anyone" on venues          for select using (true);
create policy "content readable by anyone" on shows           for select using (true);
create policy "content readable by anyone" on performances    for select using (true);
create policy "content readable by anyone" on editorial_picks for select using (true);
create policy "content readable by anyone" on show_genres     for select using (true);

-- owner-only on user tables
create policy "users read own row" on users
  for select using (auth.uid() = id);
create policy "users update own row" on users
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "status read own" on user_show_status
  for select using (auth.uid() = user_id);
create policy "status write own" on user_show_status
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "logs read own" on user_show_logs
  for select using (auth.uid() = user_id);
create policy "logs write own" on user_show_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
