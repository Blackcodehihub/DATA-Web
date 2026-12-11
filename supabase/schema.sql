-- ============================================================================
-- D.A.T.A. — Dalaguete Adventure and Tourism Assistant
-- PostgreSQL Database Schema for Supabase
-- Stores: profiles (users), destinations, reviews, favorites, itineraries,
--         itinerary_items, and explore_challenges (QR check-ins & badges)
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PROFILES (extends Supabase auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null,
  avatar_url text,
  preferred_language text not null default 'English'
    check (preferred_language in ('English', 'Filipino', 'Cebuano', 'Japanese', 'Korean', 'Simplified Chinese')),
  theme_preference text not null default 'light'
    check (theme_preference in ('light', 'dark', 'system')),
  notifications jsonb not null default '{
    "accountEmails": true,
    "itineraryReminders": true,
    "tourismUpdates": false,
    "productAnnouncements": false
  }'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by their owner"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Trigger to automatically create profile row upon Supabase Auth signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, preferred_language)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'preferred_language', 'English')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 2. DESTINATIONS
-- ----------------------------------------------------------------------------
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null
    check (category in ('Mountains', 'Beaches', 'Springs', 'Nature', 'Heritage', 'Adventure')),
  destination_type text not null default 'Popular Attraction'
    check (destination_type in ('Popular Attraction', 'Hidden Gem', 'Cultural Landmark')),
  area text not null,
  address text not null,
  short_description text not null,
  description text not null,
  secondary_description text,
  highlights jsonb not null default '[]'::jsonb,
  things_to_do jsonb not null default '[]'::jsonb,
  opening_hours text,
  entrance_fee text,
  best_time_to_visit text,
  transportation_info text,
  facilities text,
  travel_tips text,
  crowd_level text not null default 'Low'
    check (crowd_level in ('Low', 'Moderate', 'High')),
  latitude double precision not null,
  longitude double precision not null,
  image_url text not null,
  gallery jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_hidden_gem boolean not null default false,
  qr_code_token text unique,
  challenge_points integer not null default 50,
  created_at timestamptz not null default now()
);

alter table public.destinations enable row level security;

create policy "Destinations are publicly readable"
  on public.destinations for select
  using (true);

-- ----------------------------------------------------------------------------
-- 3. REVIEWS
-- ----------------------------------------------------------------------------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  destination_id uuid not null references public.destinations (id) on delete cascade,
  author_name text not null,
  author_avatar text,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text not null,
  photo_url text,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

create policy "Reviews are publicly readable"
  on public.reviews for select
  using (true);

create policy "Authenticated users can create reviews"
  on public.reviews for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own reviews"
  on public.reviews for update
  using (auth.uid() = user_id);

create policy "Users can delete their own reviews"
  on public.reviews for delete
  using (auth.uid() = user_id);

create index if not exists idx_reviews_destination on public.reviews (destination_id);
create index if not exists idx_reviews_user on public.reviews (user_id);

-- ----------------------------------------------------------------------------
-- 4. FAVORITES
-- ----------------------------------------------------------------------------
create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  destination_id uuid not null references public.destinations (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, destination_id)
);

alter table public.favorites enable row level security;

create policy "Users can view their own favorites"
  on public.favorites for select
  using (auth.uid() = user_id);

create policy "Users can add their own favorites"
  on public.favorites for insert
  with check (auth.uid() = user_id);

create policy "Users can remove their own favorites"
  on public.favorites for delete
  using (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 5. ITINERARIES & ITINERARY ITEMS
-- ----------------------------------------------------------------------------
create table if not exists public.itineraries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  travel_date date,
  description text default '',
  notes text default '',
  cover_image text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.itineraries enable row level security;

create policy "Users can manage their own itineraries"
  on public.itineraries for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.itinerary_items (
  id uuid primary key default gen_random_uuid(),
  itinerary_id uuid not null references public.itineraries (id) on delete cascade,
  destination_id uuid not null references public.destinations (id) on delete cascade,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  unique (itinerary_id, destination_id)
);

alter table public.itinerary_items enable row level security;

create policy "Users can manage items in their own itineraries"
  on public.itinerary_items for all
  using (
    exists (
      select 1 from public.itineraries i
      where i.id = itinerary_items.itinerary_id and i.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.itineraries i
      where i.id = itinerary_items.itinerary_id and i.user_id = auth.uid()
    )
  );

-- ----------------------------------------------------------------------------
-- 6. EXPLORE & PLAY CHECK-INS (QR Challenges & Badges)
-- ----------------------------------------------------------------------------
create table if not exists public.challenge_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  destination_id uuid not null references public.destinations (id) on delete cascade,
  points_earned integer not null default 50,
  checked_in_at timestamptz not null default now(),
  unique (user_id, destination_id)
);

alter table public.challenge_checkins enable row level security;

create policy "Users can manage their own challenge check-ins"
  on public.challenge_checkins for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 7. SUPABASE STORAGE BUCKETS (Avatars & Review Photos)
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values
  ('avatars', 'avatars', true),
  ('review-photos', 'review-photos', true),
  ('destinations', 'destinations', true)
on conflict (id) do nothing;

create policy "Public read access for avatars"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Users can upload their own avatar"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.role() = 'authenticated');

create policy "Public read access for review photos"
  on storage.objects for select
  using (bucket_id = 'review-photos');

create policy "Users can upload review photos"
  on storage.objects for insert
  with check (bucket_id = 'review-photos' and auth.role() = 'authenticated');
