// Régénère data/croquettes.js à partir de la table Supabase public.croquettes_chien (recettes publiées).
// Usage : SUPABASE_URL=… SUPABASE_ANON_KEY=… node scripts/croquettes-export.mjs
// La clé « anon » suffit : la politique RLS ne laisse lire que les lignes au statut « publie ».
import { writeFileSync } from 'node:fs'

const { SUPABASE_URL, SUPABASE_ANON_KEY } = process.env
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('Définis SUPABASE_URL et SUPABASE_ANON_KEY.')
  process.exit(1)
}

const FIELDS = [
  'slug', 'brand', 'range', 'name', 'source_name', 'source_url', 'age', 'sizes', 'size_text', 'claims',
  'sterilised', 'light', 'grain_free', 'cereals', 'animal_sources', 'ingredients', 'analytical_raw',
  'protein', 'fat', 'fibre', 'ash', 'moisture', 'calcium', 'phosphorus', 'omega3', 'omega6',
  'kcal_per_kg', 'kcal_raw', 'pack_sizes_kg', 'amazon_asin', 'veterinary_diet', 'checked_at',
]

const res = await fetch(`${SUPABASE_URL}/rest/v1/croquettes_chien?select=${FIELDS.join(',')}&status=eq.publie&order=brand,name`, {
  headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
})
if (!res.ok) {
  console.error(`Supabase : ${res.status} ${await res.text()}`)
  process.exit(1)
}
const rows = (await res.json()).map((r) => ({
  ...r,
  // numeric Postgres → nombre JS
  ...Object.fromEntries(['protein', 'fat', 'fibre', 'ash', 'moisture', 'calcium', 'phosphorus', 'omega3', 'omega6']
    .map((k) => [k, r[k] === null ? null : Number(r[k])])),
  pack_sizes_kg: (r.pack_sizes_kg || []).map(Number),
}))
const updated = rows.map((r) => r.checked_at).sort().at(-1)

writeFileSync('data/croquettes.js', `// Comparateur de croquettes : instantané des recettes publiées de la table Supabase
// public.croquettes_chien (projet Canymo). Chaque chiffre vient de la page du fabricant (source_url),
// relevée à la date checked_at. Régénérer avec : node scripts/croquettes-export.mjs
// Voir README, section « Comparateur de croquettes ».

export const CROQUETTES_UPDATED = '${updated}'

export const CROQUETTES = ${JSON.stringify(rows, null, 2)}
`)
console.log(`${rows.length} recettes écrites dans data/croquettes.js`)
