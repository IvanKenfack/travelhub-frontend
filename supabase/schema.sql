-- À exécuter une fois dans Supabase : SQL Editor → New query → Run.
-- Peut être relancé sans danger : rien n'est supprimé.

-- 1. Bucket public en lecture ; limites identiques à src/lib/validation/image.ts
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('trip-images', 'trip-images', true, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- 2. Photos des voyages. trip_id = id_voyage dans Django (autre base : pas de clé étrangère possible)
create table if not exists public.trip_images (
  id uuid primary key default gen_random_uuid(),
  trip_id bigint not null,
  path text not null unique,
  is_cover boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists trip_images_trip_id_idx on public.trip_images (trip_id);

-- 3. RLS activé sans aucune règle : seul le serveur Next.js (clé secrète) accède à la table
alter table public.trip_images enable row level security;
revoke all on public.trip_images from anon, authenticated;
grant select, insert, update, delete on public.trip_images to service_role;
