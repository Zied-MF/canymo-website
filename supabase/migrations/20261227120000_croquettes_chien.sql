-- Comparateur de croquettes (canymo.com/comparateur/croquettes-chien)
-- Base produits : une ligne par recette, données relevées sur le site du fabricant.
-- Lecture publique (données publiques des fabricants), écriture réservée au service.

create table if not exists public.croquettes_chien (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  brand text not null,
  range text,
  name text not null,
  source_name text,                 -- nom exact sur la page du fabricant
  source_url text not null,         -- page fabricant lue
  age text not null check (age in ('chiot', 'adulte', 'senior', 'tous')),
  sizes text[] not null default '{}',   -- mini, moyen, grand, géant, tous
  size_text text,
  claims text[] not null default '{}',  -- allégations écrites par le fabricant
  sterilised boolean not null default false,  -- recette destinée aux chiens stérilisés (fabricant)
  light boolean not null default false,       -- recette allégée / contrôle du poids (fabricant)
  grain_free boolean,               -- aucun ingrédient céréalier dans la composition (calculé)
  cereals text[],                   -- céréales trouvées dans la composition
  animal_sources text[],            -- sources animales trouvées dans la composition
  ingredients text,
  analytical_raw text,
  protein numeric, fat numeric, fibre numeric, ash numeric, moisture numeric,
  calcium numeric, phosphorus numeric, omega3 numeric, omega6 numeric,
  kcal_per_kg integer,              -- énergie publiée par le fabricant
  kcal_raw text,
  pack_sizes_kg numeric[] not null default '{}',
  amazon_asin text,
  veterinary_diet boolean not null default false,
  status text not null default 'incomplet' check (status in ('publie', 'incomplet', 'retire')),
  missing text[] not null default '{}',     -- données manquantes qui bloquent la publication
  notes text,
  checked_at date not null,                 -- date du relevé sur le site du fabricant
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists croquettes_chien_status_idx on public.croquettes_chien (status);
create index if not exists croquettes_chien_brand_idx on public.croquettes_chien (brand);

alter table public.croquettes_chien enable row level security;

drop policy if exists "Lecture publique des croquettes publiées" on public.croquettes_chien;
create policy "Lecture publique des croquettes publiées"
  on public.croquettes_chien for select
  to anon, authenticated
  using (status = 'publie');

create or replace function public.croquettes_chien_touch()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists croquettes_chien_touch on public.croquettes_chien;
create trigger croquettes_chien_touch before update on public.croquettes_chien
  for each row execute function public.croquettes_chien_touch();
