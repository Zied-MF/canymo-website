-- Comparateur de croquettes (canymo.com) : base produits.
-- Source relue en PR : data/croquettes.js. Import : node scripts/croquettes-supabase.mjs > import.sql
-- Données publiques (fiches fabricants) : lecture ouverte, écriture réservée au service.

create table if not exists public.dog_foods (
  slug text primary key,
  brand text not null,
  brand_name text not null,
  name text not null,
  official_name text not null,
  url text not null,
  asin text,
  age text not null check (age in ('chiot', 'adulte', 'senior', 'tous')),
  size text not null check (size in ('mini', 'moyen', 'grand', 'moyen-grand', 'toutes')),
  size_quote text,
  sterilised boolean not null default false,
  light boolean not null default false,
  grain_free boolean not null default false,
  hypoallergenic boolean not null default false,
  claim_note text,
  ingredients text not null,
  ingredients_lang text not null default 'fr',
  protein numeric(5, 2) not null,
  fat numeric(5, 2) not null,
  fibre numeric(5, 2) not null,
  ash numeric(5, 2) not null,
  moisture numeric(5, 2),
  calcium numeric(5, 2),
  phosphorus numeric(5, 2),
  kcal_per_kg integer not null check (kcal_per_kg between 2500 and 6000),
  kcal_quote text not null,
  kcal_method text,
  bags numeric[],
  checked_at date not null,
  updated_at timestamptz not null default now()
);

comment on table public.dog_foods is 'Comparateur de croquettes canymo.com : données relevées sur les fiches officielles des fabricants (copie de data/croquettes.js).';

alter table public.dog_foods enable row level security;

drop policy if exists "dog_foods lecture publique" on public.dog_foods;
create policy "dog_foods lecture publique" on public.dog_foods for select to anon, authenticated using (true);
