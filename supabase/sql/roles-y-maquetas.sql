-- ============================================================================
-- Roles y maquetas privadas — ibratt-website
-- Ejecutar una vez en Supabase → SQL Editor. Es idempotente: se puede volver a
-- correr sin romper nada.
-- ============================================================================

-- 1) Tabla de perfiles con rol (la misma que define src/lib/db/schema).
--    Si ya la creaste con drizzle-kit, estas dos sentencias no hacen nada.
do $$
begin
  create type public.role as enum ('artist', 'producer');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  role public.role not null,
  created_at timestamp not null default now()
);

-- 2) RLS: cada usuario solo puede leer su propio perfil.
--    Sin esto, cualquiera con la publishable key podría listar perfiles (emails y roles).
alter table public.profiles enable row level security;

drop policy if exists "Cada usuario lee su perfil" on public.profiles;
create policy "Cada usuario lee su perfil"
  on public.profiles
  for select
  to authenticated
  using (id = (select auth.uid()));

-- 3) Asignar roles. Las cuentas tienen que existir antes (registrarse en /signup
--    o con Google). Cambia los correos y descomenta.
--
-- insert into public.profiles (id, email, role)
-- select id, email, 'producer' from auth.users where email = 'CORREO_DEL_PRODUCTOR'
-- on conflict (id) do update set role = excluded.role;
--
-- insert into public.profiles (id, email, role)
-- select id, email, 'artist' from auth.users where email = 'CORREO_DEL_ARTISTA'
-- on conflict (id) do update set role = excluded.role;

-- 4) Bucket PRIVADO para las maquetas (antes en public/my-ref).
insert into storage.buckets (id, name, public)
values ('artist-demos', 'artist-demos', false)
on conflict (id) do nothing;

-- 5) Solo artist y producer pueden listar las maquetas y generar links firmados.
drop policy if exists "Artista y productor leen maquetas" on storage.objects;
create policy "Artista y productor leen maquetas"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'artist-demos'
    and exists (
      select 1
      from public.profiles p
      where p.id = (select auth.uid())
        and p.role in ('artist', 'producer')
    )
  );

-- Después: sube los archivos de private/my-ref al bucket "artist-demos"
-- desde Supabase → Storage (arrastrar y soltar).
