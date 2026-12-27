// Génère le SQL d'import (upsert) de la table public.dog_foods depuis data/croquettes.js.
// Usage : node scripts/croquettes-supabase.mjs > import.sql, puis exécuter le fichier sur le projet Supabase Canymo
// (après la migration supabase/migrations/20261227120000_dog_foods.sql).
import { readFileSync } from 'node:fs'

const src = readFileSync(new URL('../data/croquettes.js', import.meta.url), 'utf8')
const { BRANDS, CROQUETTES } = await import(`data:text/javascript,${encodeURIComponent(src)}`)

const q = (v) => (v === null || v === undefined ? 'null' : `'${String(v).replace(/'/g, "''")}'`)
const n = (v) => (v === null || v === undefined ? 'null' : String(v))
const b = (v) => (v ? 'true' : 'false')
const arr = (v) => (v ? `array[${v.join(', ')}]::numeric[]` : 'null')

const cols = ['slug', 'brand', 'brand_name', 'name', 'official_name', 'url', 'asin', 'age', 'size', 'size_quote', 'sterilised', 'light', 'grain_free', 'hypoallergenic', 'claim_note', 'ingredients', 'ingredients_lang', 'protein', 'fat', 'fibre', 'ash', 'moisture', 'calcium', 'phosphorus', 'kcal_per_kg', 'kcal_quote', 'kcal_method', 'bags', 'checked_at']

const rows = CROQUETTES.map((p) => {
  const brand = BRANDS.find((x) => x.key === p.brand)
  const a = p.analytic
  return `(${[q(p.slug), q(p.brand), q(brand.name), q(p.name), q(p.officialName), q(p.url), q(p.asin), q(p.age), q(p.size), q(p.sizeQuote), b(p.sterilised), b(p.light), b(p.grainFree), b(p.hypoallergenic), q(p.claimNote), q(p.ingredients), q(p.ingredientsLang), n(a.protein), n(a.fat), n(a.fibre), n(a.ash), n(a.moisture), n(a.calcium), n(a.phosphorus), n(p.kcalPerKg), q(p.kcalQuote), q(p.kcalMethod), arr(p.bags), q(p.checked)].join(', ')})`
})

const updates = cols.filter((c) => c !== 'slug').map((c) => `${c} = excluded.${c}`).join(', ')
process.stdout.write(`insert into public.dog_foods (${cols.join(', ')}) values\n${rows.join(',\n')}\non conflict (slug) do update set ${updates}, updated_at = now();\n`)
