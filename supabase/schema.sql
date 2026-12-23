-- The Possibility Space: production content and community schema
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'editor' check (role in ('admin','editor'))
);

create table if not exists public.guests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  role text,
  location text,
  country text,
  bio text,
  image_url text,
  website_url text,
  instagram_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.episodes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  summary text,
  description text,
  guest_id uuid references public.guests(id) on delete set null,
  category text not null default 'Perspectives',
  tags text[] not null default '{}',
  cover_url text,
  youtube_url text,
  spotify_url text,
  apple_url text,
  audio_url text,
  transcript text,
  chapters jsonb not null default '[]'::jsonb,
  published boolean not null default false,
  published_at timestamptz,
  views bigint not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  body text,
  cover_url text,
  author text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.guest_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  location text,
  profession text,
  story text not null,
  links text,
  status text not null default 'new' check (status in ('new','reviewing','accepted','declined')),
  created_at timestamptz not null default now()
);

create table if not exists public.community_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text,
  message text not null,
  episode_id uuid references public.episodes(id) on delete set null,
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.guests enable row level security;
alter table public.episodes enable row level security;
alter table public.articles enable row level security;
alter table public.guest_applications enable row level security;
alter table public.community_messages enable row level security;
alter table public.contact_messages enable row level security;

create or replace function public.is_tps_admin()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','editor'));
$$;

create policy "Public can read published episodes" on public.episodes for select using (published = true or public.is_tps_admin());
create policy "Editors manage episodes" on public.episodes for all using (public.is_tps_admin()) with check (public.is_tps_admin());
create policy "Public can read guests" on public.guests for select using (true);
create policy "Editors manage guests" on public.guests for all using (public.is_tps_admin()) with check (public.is_tps_admin());
create policy "Public can read published articles" on public.articles for select using (published = true or public.is_tps_admin());
create policy "Editors manage articles" on public.articles for all using (public.is_tps_admin()) with check (public.is_tps_admin());
create policy "Public can submit guest applications" on public.guest_applications for insert with check (true);
create policy "Editors manage applications" on public.guest_applications for all using (public.is_tps_admin()) with check (public.is_tps_admin());
create policy "Public can submit community messages" on public.community_messages for insert with check (true);
create policy "Public can read approved community messages" on public.community_messages for select using (approved = true or public.is_tps_admin());
create policy "Editors manage community messages" on public.community_messages for all using (public.is_tps_admin()) with check (public.is_tps_admin());
create policy "Public can submit contact messages" on public.contact_messages for insert with check (true);
create policy "Editors read contact messages" on public.contact_messages for select using (public.is_tps_admin());

insert into storage.buckets (id, name, public) values ('tps-media','tps-media',true) on conflict (id) do nothing;
create policy "Public can view TPS media" on storage.objects for select using (bucket_id = 'tps-media');
create policy "Editors upload TPS media" on storage.objects for insert with check (bucket_id = 'tps-media' and public.is_tps_admin());
create policy "Editors update TPS media" on storage.objects for update using (bucket_id = 'tps-media' and public.is_tps_admin());
create policy "Editors delete TPS media" on storage.objects for delete using (bucket_id = 'tps-media' and public.is_tps_admin());

-- After creating your first account, promote it from the SQL editor:
-- insert into public.profiles (id, display_name, role)
-- select id, 'TPS Admin', 'admin' from auth.users where email = 'YOUR_EMAIL';

-- Public-safe view counter. The browser can call this RPC without update permission.
create or replace function public.increment_episode_views(episode_slug text)
returns void language sql security definer set search_path = public
as $$
  update public.episodes set views = views + 1 where slug = episode_slug and published = true;
$$;
grant execute on function public.increment_episode_views(text) to anon, authenticated;
