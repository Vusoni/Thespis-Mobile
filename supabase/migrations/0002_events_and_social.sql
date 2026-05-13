-- Thespis schema v2 — pivot from "Letterboxd for theatre" to "events + social".
--
-- Rationale (see project_problem memory): drop post-show review concept
-- (user_show_logs, want/seen status, editorial_picks) and replace the
-- shows/performances/show_genres trio with a flat `events` table tied to
-- Ticketmaster Discovery ingestion. Add the social layer: event_attendance,
-- saved_events, connections, messages.

-- ─── drop legacy theatre-show artefacts ──────────────────────────────────────

drop trigger if exists shows_genre_valid_check on shows;
drop trigger if exists shows_set_updated_at  on shows;
drop function if exists check_show_genre_valid();

drop table if exists user_show_logs       cascade;
drop table if exists user_show_status     cascade;
drop table if exists editorial_picks      cascade;
drop table if exists performances         cascade;
drop table if exists shows                cascade;
drop table if exists show_genres          cascade;

-- ─── extend users table → social profile ────────────────────────────────────

alter table users
  add column if not exists username      text,
  add column if not exists bio           text,
  add column if not exists avatar_url    text,
  add column if not exists birth_year    int,
  add column if not exists is_premium    boolean not null default false,
  add column if not exists premium_until timestamptz,
  add column if not exists updated_at    timestamptz not null default now();

-- Rename Day-1 `genres_liked` to align with spec terminology.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'users' and column_name = 'genres_liked'
  ) then
    alter table users rename column genres_liked to interests;
  elsif not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'users' and column_name = 'interests'
  ) then
    alter table users add column interests text[];
  end if;
end $$;

-- Backfill username for any pre-existing rows; then enforce uniqueness.
update users
  set username = 'user_' || substr(id::text, 1, 8)
  where username is null;

alter table users alter column username set not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'users_username_unique' and conrelid = 'public.users'::regclass
  ) then
    alter table users add constraint users_username_unique unique (username);
  end if;
end $$;

create trigger users_set_updated_at
  before update on users
  for each row execute procedure set_updated_at();

-- Refresh signup trigger to populate display_name + username from metadata.
create or replace function handle_new_user() returns trigger as $$
begin
  insert into public.users (id, username, display_name, locale)
  values (
    new.id,
    'user_' || substr(new.id::text, 1, 8),
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      'Nowy widz'
    ),
    'pl'
  );
  return new;
end;
$$ language plpgsql security definer;

-- ─── events table ────────────────────────────────────────────────────────────

create table events (
  id              text primary key,
  source          text not null default 'ticketmaster',
  title           text not null,
  description     text,
  category        text,
  venue_id        uuid references venues(id) on delete set null,
  venue_name      text,
  venue_address   text,
  city_id         uuid references cities(id) on delete set null,
  city            text,
  latitude        numeric(9,6),
  longitude       numeric(9,6),
  starts_at       timestamptz not null,
  ends_at         timestamptz,
  image_url       text,
  image_blurhash  text,
  ticket_url      text,
  price_min       numeric,
  price_max       numeric,
  currency        text not null default 'PLN',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index events_city_starts_idx on events(city_id, starts_at);
create index events_category_idx   on events(category, starts_at);
create index events_starts_idx     on events(starts_at);

create trigger events_set_updated_at
  before update on events
  for each row execute procedure set_updated_at();

-- ─── event_attendance — replaces user_show_status ────────────────────────────

create table event_attendance (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references users(id) on delete cascade,
  event_id   text not null references events(id) on delete cascade,
  status     text not null check (status in ('going', 'interested')),
  created_at timestamptz not null default now(),
  unique (user_id, event_id)
);
create index event_attendance_event_idx on event_attendance(event_id);
create index event_attendance_user_idx  on event_attendance(user_id);

-- ─── saved_events ────────────────────────────────────────────────────────────

create table saved_events (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references users(id) on delete cascade,
  event_id   text not null references events(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, event_id)
);
create index saved_events_user_idx on saved_events(user_id);

-- ─── connections — pairwise link with optional shared event ─────────────────

create table connections (
  id          uuid primary key default uuid_generate_v4(),
  sender_id   uuid not null references users(id) on delete cascade,
  receiver_id uuid not null references users(id) on delete cascade,
  event_id    text references events(id) on delete set null,
  status      text not null check (status in ('pending', 'accepted', 'declined')) default 'pending',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (sender_id, receiver_id),
  check (sender_id <> receiver_id)
);
create index connections_receiver_idx on connections(receiver_id, status);
create index connections_sender_idx   on connections(sender_id, status);

create trigger connections_set_updated_at
  before update on connections
  for each row execute procedure set_updated_at();

-- ─── messages ────────────────────────────────────────────────────────────────

create table messages (
  id             uuid primary key default uuid_generate_v4(),
  connection_id  uuid not null references connections(id) on delete cascade,
  sender_id      uuid not null references users(id) on delete cascade,
  content        text not null check (char_length(content) between 1 and 2000),
  read_at        timestamptz,
  created_at     timestamptz not null default now()
);
create index messages_connection_idx on messages(connection_id, created_at);

-- ─── RLS ─────────────────────────────────────────────────────────────────────

alter table events           enable row level security;
alter table event_attendance enable row level security;
alter table saved_events     enable row level security;
alter table connections      enable row level security;
alter table messages         enable row level security;

-- events: world-readable; ingestion writes via service role bypass RLS.
create policy "events readable by anyone" on events for select using (true);

-- attendance: anyone can see who is going (this is the whole social premise);
-- but only the owner can mutate their own row.
create policy "attendance readable by anyone" on event_attendance for select using (true);
create policy "users manage own attendance"   on event_attendance for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- saved: private to the owner.
create policy "saved readable by owner" on saved_events for select using (auth.uid() = user_id);
create policy "users manage own saved"  on saved_events for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- connections: visible to either participant; only sender can create/delete,
-- either side can update (for accept / decline).
create policy "connections readable by participants" on connections for select
  using (auth.uid() = sender_id or auth.uid() = receiver_id);
create policy "connections sender inserts" on connections for insert
  with check (auth.uid() = sender_id);
create policy "connections participants update" on connections for update
  using (auth.uid() = sender_id or auth.uid() = receiver_id);
create policy "connections sender deletes" on connections for delete
  using (auth.uid() = sender_id);

-- messages: readable + writeable only when connection is accepted and the
-- caller is one of the two participants.
create policy "messages readable by participants" on messages for select
  using (
    exists (
      select 1 from connections c
      where c.id = messages.connection_id
        and c.status = 'accepted'
        and (c.sender_id = auth.uid() or c.receiver_id = auth.uid())
    )
  );
create policy "messages sent by accepted participant" on messages for insert
  with check (
    auth.uid() = sender_id and
    exists (
      select 1 from connections c
      where c.id = connection_id
        and c.status = 'accepted'
        and (c.sender_id = auth.uid() or c.receiver_id = auth.uid())
    )
  );
create policy "messages read receipts" on messages for update
  using (
    auth.uid() <> sender_id and
    exists (
      select 1 from connections c
      where c.id = messages.connection_id
        and (c.sender_id = auth.uid() or c.receiver_id = auth.uid())
    )
  );
