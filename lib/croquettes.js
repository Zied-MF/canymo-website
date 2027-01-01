import { CROQUETTES } from '@/data/croquettes'
import { computeRation } from '@/lib/ration'

export const COMPARATEUR_PATH = '/comparateur/croquettes-chien'
export const METHODOLOGIE_PATH = '/comparateur/methodologie'

// Une sélection n'est publiée qu'à partir de ce nombre de recettes : en dessous, la page serait trop mince.
export const MIN_SELECTION = 5

export const AGE_LABELS = { chiot: 'Chiot', adulte: 'Adulte', senior: 'Senior', tous: 'Tous âges' }
export const SIZE_LABELS = { mini: 'Petite taille', moyen: 'Taille moyenne', grand: 'Grande taille', 'géant': 'Très grande taille', tous: 'Toutes tailles' }

export function productPath(p) {
  return `${COMPARATEUR_PATH}/${p.slug}`
}

export function fullName(p) {
  return p.range && p.range !== p.brand ? `${p.brand} ${p.range} ${p.name}` : `${p.brand} ${p.name}`
}

export function getProductBySlug(slug) {
  return CROQUETTES.find((p) => p.slug === slug) || null
}

export function fmt(n, digits = 1) {
  return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: digits })
}

export function kcalPer100g(p) {
  return Math.round(p.kcal_per_kg / 10)
}

export function hasSize(p, size) {
  return p.sizes.includes(size) || p.sizes.includes('tous') || (size === 'grand' && p.sizes.includes('géant'))
}

/** Sources animales distinctes, toutes précisées (aucune « protéine animale » sans espèce). */
export function animalCount(p) {
  return (p.animal_sources || []).length
}
export function limitedAnimalSources(p) {
  const s = p.animal_sources || []
  return s.length > 0 && s.length <= 2 && !s.includes('animal non précisé')
}

export function isWeightCare(p) {
  return p.sterilised || p.light
}

// Filtres de la page catégorie (côté client, toutes les recettes restent dans le HTML)
export const FILTER_GROUPS = [
  {
    key: 'age',
    label: 'Âge',
    options: [
      { key: 'chiot', label: 'Chiot', test: (p) => p.age === 'chiot' },
      { key: 'adulte', label: 'Adulte', test: (p) => p.age === 'adulte' || p.age === 'tous' },
      { key: 'senior', label: 'Senior', test: (p) => p.age === 'senior' || p.age === 'tous' },
    ],
  },
  {
    key: 'taille',
    label: 'Taille du chien',
    options: [
      { key: 'mini', label: 'Petite (jusqu’à 10 kg)', test: (p) => hasSize(p, 'mini') },
      { key: 'moyen', label: 'Moyenne (11 à 25 kg)', test: (p) => hasSize(p, 'moyen') },
      { key: 'grand', label: 'Grande (26 kg et plus)', test: (p) => hasSize(p, 'grand') },
    ],
  },
  {
    key: 'besoin',
    label: 'Besoin',
    options: [
      { key: 'sterilise', label: 'Stérilisé ou light', test: isWeightCare },
      { key: 'sans-cereales', label: 'Sans céréales', test: (p) => p.grain_free === true },
      { key: 'sources-limitees', label: '1 ou 2 sources animales', test: limitedAnimalSources },
    ],
  },
]

export const SORTS = [
  { key: 'marque', label: 'Marque (A à Z)' },
  { key: 'proteines', label: 'Protéines (le plus d’abord)' },
  { key: 'graisses', label: 'Matières grasses (le moins d’abord)' },
  { key: 'energie', label: 'Énergie (le moins d’abord)' },
  { key: 'fibres', label: 'Fibres (le plus d’abord)' },
]

export function sortByBrand(list) {
  return [...list].sort((a, b) => a.brand.localeCompare(b.brand, 'fr') || fullName(a).localeCompare(fullName(b), 'fr'))
}

// Sélections : une page par besoin ou par marque (requête principale et volumes : voir la PR du chantier 8)
export const SELECTIONS = [
  {
    slug: 'sterilise',
    kind: 'besoin',
    label: 'Chien stérilisé',
    h1: 'Croquettes pour chien stérilisé : les recettes allégées comparées',
    title: 'Croquettes chien stérilisé : comparatif des recettes allégées',
    intro: 'Les recettes que le fabricant destine aux chiens stérilisés ou en surpoids (light, contrôle du poids), avec leur densité énergétique et la ration qu’elles donnent selon le poids de ton chien.',
    criteria: 'Recettes que le fabricant présente pour chien stérilisé, light ou contrôle du poids (mention écrite sur sa page).',
    test: isWeightCare,
    sortKey: 'energie',
  },
  {
    slug: 'sans-cereales',
    kind: 'besoin',
    label: 'Sans céréales',
    h1: 'Croquettes sans céréales pour chien : composition et ration comparées',
    title: 'Croquettes sans céréales pour chien : comparatif des recettes',
    intro: 'Les recettes dont la composition ne contient aucune céréale, avec ce qui remplace l’amidon (pois, patate douce, pomme de terre, manioc), leurs protéines et leur énergie.',
    criteria: 'Aucun ingrédient céréalier dans la composition publiée par le fabricant (blé, froment, maïs, riz, orge, avoine, seigle, épeautre, sorgho, millet, triticale). Le quinoa, pseudo-céréale, n’est pas compté comme céréale.',
    test: (p) => p.grain_free === true,
    sortKey: 'proteines',
  },
  {
    slug: 'hypoallergeniques',
    kind: 'besoin',
    label: 'Hypoallergéniques',
    h1: 'Croquettes hypoallergéniques pour chien : les recettes à sources animales limitées',
    title: 'Croquettes hypoallergéniques pour chien : comparatif',
    intro: 'Les recettes qui n’utilisent qu’une ou deux sources animales, toutes nommées dans la composition.',
    criteria: '1 ou 2 sources animales précisées dans la composition (viande, poisson, œuf, graisse et huile comprises), aucune « protéine » ou « graisse animale » sans espèce.',
    test: limitedAnimalSources,
    sortKey: 'proteines',
  },
  {
    slug: 'chiot',
    kind: 'age',
    label: 'Chiot',
    h1: 'Croquettes pour chiot : composition et énergie des recettes comparées',
    title: 'Croquettes chiot : comparatif des recettes par taille',
    intro: 'Les recettes de croissance, classées par taille adulte attendue, avec leurs protéines, leur calcium quand le fabricant le publie et leur densité énergétique.',
    criteria: 'Recettes que le fabricant destine aux chiots (croissance).',
    test: (p) => p.age === 'chiot',
    sortKey: 'marque',
  },
  {
    slug: 'senior',
    kind: 'age',
    label: 'Chien senior',
    h1: 'Croquettes pour chien senior : les recettes comparées',
    title: 'Croquettes chien senior : comparatif des recettes',
    intro: 'Les recettes que le fabricant destine aux chiens âgés, avec l’âge à partir duquel il les conseille, leurs protéines et leur énergie.',
    criteria: 'Recettes que le fabricant destine aux chiens seniors ou matures.',
    test: (p) => p.age === 'senior',
    sortKey: 'marque',
  },
  {
    slug: 'petit-chien',
    kind: 'taille',
    label: 'Petit chien',
    h1: 'Croquettes pour petit chien : les recettes petite taille comparées',
    title: 'Croquettes petit chien : comparatif des recettes petite taille',
    intro: 'Les recettes pour chiens de petite taille (jusqu’à 10 kg environ), plus denses en énergie, avec la ration qu’elles donnent pour 3, 5 ou 8 kg.',
    criteria: 'Recettes que le fabricant destine aux chiens de petite taille, ou à toutes les tailles.',
    test: (p) => hasSize(p, 'mini'),
    sortKey: 'marque',
  },
  {
    slug: 'grand-chien',
    kind: 'taille',
    label: 'Grand chien',
    h1: 'Croquettes pour grand chien : les recettes grande race comparées',
    title: 'Croquettes grand chien : comparatif des recettes grande race',
    intro: 'Les recettes pour chiens de grande taille (26 kg et plus), avec leur densité énergétique et la ration qu’elles donnent pour 30 ou 40 kg.',
    criteria: 'Recettes que le fabricant destine aux chiens de grande ou très grande taille, ou à toutes les tailles.',
    test: (p) => hasSize(p, 'grand'),
    sortKey: 'marque',
  },
  {
    slug: 'royal-canin',
    kind: 'marque',
    brand: 'Royal Canin',
    label: 'Royal Canin',
    h1: 'Croquettes Royal Canin pour chien : composition et ration de chaque recette',
    title: 'Croquettes Royal Canin chien : composition et ration',
    intro: 'Les recettes Royal Canin du comparateur, avec la composition analytique et l’énergie publiées par la marque.',
    criteria: 'Recettes Royal Canin pour chien (hors aliments vétérinaires) dont la page de la marque publie la composition et l’énergie.',
    test: (p) => p.brand === 'Royal Canin',
    sortKey: 'marque',
  },
  {
    slug: 'pro-plan',
    kind: 'marque',
    brand: 'Purina Pro Plan',
    label: 'Purina Pro Plan',
    h1: 'Croquettes Pro Plan pour chien : composition et ration de chaque recette',
    title: 'Croquettes Pro Plan chien : composition et ration',
    intro: 'Les recettes Purina Pro Plan du comparateur, avec la composition analytique et l’énergie publiées par la marque.',
    criteria: 'Recettes Purina Pro Plan pour chien (hors Veterinary Diets) dont la page de la marque publie la composition et l’énergie.',
    test: (p) => p.brand === 'Purina Pro Plan',
    sortKey: 'marque',
  },
  {
    slug: 'hills',
    kind: 'marque',
    brand: "Hill's",
    label: "Hill's Science Plan",
    h1: 'Croquettes Hill’s Science Plan pour chien : composition et ration',
    title: 'Croquettes Hill’s chien : composition et ration des recettes',
    intro: 'Les recettes Hill’s Science Plan du comparateur, avec la composition analytique et l’énergie publiées par la marque.',
    criteria: 'Recettes Hill’s Science Plan pour chien (hors Prescription Diet) dont la page de la marque publie la composition et l’énergie.',
    test: (p) => p.brand === "Hill's",
    sortKey: 'marque',
  },
  {
    slug: 'farmina',
    kind: 'marque',
    brand: 'Farmina',
    label: 'Farmina N&D',
    h1: 'Croquettes Farmina N&D pour chien : composition et ration',
    title: 'Croquettes Farmina N&D chien : composition et ration',
    intro: 'Les recettes Farmina N&D du comparateur, avec la composition analytique et l’énergie publiées par la marque.',
    criteria: 'Recettes Farmina N&D pour chien (hors Vet Life) dont la page de la marque publie la composition et l’énergie.',
    test: (p) => p.brand === 'Farmina',
    sortKey: 'marque',
  },
]

export function selectionPath(s) {
  return `${COMPARATEUR_PATH}/${s.slug}`
}

export function selectionProducts(s) {
  return sortBy(CROQUETTES.filter(s.test), s.sortKey)
}

/** Sélections publiées : au moins MIN_SELECTION recettes. */
export function activeSelections() {
  return SELECTIONS.filter((s) => CROQUETTES.filter(s.test).length >= MIN_SELECTION)
}

export function getSelectionBySlug(slug) {
  return activeSelections().find((s) => s.slug === slug) || null
}

export function sortBy(list, key) {
  const l = [...list]
  if (key === 'proteines') return l.sort((a, b) => b.protein - a.protein || a.fat - b.fat)
  if (key === 'graisses') return l.sort((a, b) => a.fat - b.fat)
  if (key === 'energie') return l.sort((a, b) => a.kcal_per_kg - b.kcal_per_kg)
  if (key === 'fibres') return l.sort((a, b) => b.fibre - a.fibre)
  return sortByBrand(l)
}

export function median(values) {
  const v = values.filter((x) => x !== null && x !== undefined).sort((a, b) => a - b)
  if (!v.length) return null
  const m = Math.floor(v.length / 2)
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2
}

export function stats(list) {
  return {
    count: list.length,
    protein: median(list.map((p) => p.protein)),
    fat: median(list.map((p) => p.fat)),
    fibre: median(list.map((p) => p.fibre)),
    kcal: median(list.map((p) => p.kcal_per_kg)),
    proteinMin: Math.min(...list.map((p) => p.protein)),
    proteinMax: Math.max(...list.map((p) => p.protein)),
    kcalMin: Math.min(...list.map((p) => p.kcal_per_kg)),
    kcalMax: Math.max(...list.map((p) => p.kcal_per_kg)),
  }
}

/** Segment de comparaison d'une recette : même âge (adulte et tous âges ensemble). */
export function segment(p) {
  const age = p.age === 'tous' ? 'adulte' : p.age
  return CROQUETTES.filter((q) => (q.age === 'tous' ? 'adulte' : q.age) === age)
}

export const SEGMENT_LABELS = { chiot: 'recettes chiot', adulte: 'recettes adulte', senior: 'recettes senior', tous: 'recettes adulte' }

// Poids de référence du tableau de ration, selon la taille visée par la recette
export function referenceWeights(p) {
  const s = p.sizes
  if (s.includes('tous')) return [5, 10, 20, 30, 40]
  const w = []
  if (s.includes('mini')) w.push(3, 5, 8)
  if (s.includes('moyen')) w.push(12, 18, 25)
  if (s.includes('grand') || s.includes('géant')) w.push(30, 40)
  if (s.includes('géant')) w.push(50)
  return [...new Set(w)]
}

/** Ration quotidienne d'entretien (lib/ration.js), en grammes, chien adulte d'activité normale. */
export function rationTable(p) {
  const kcal100 = p.kcal_per_kg / 10
  return referenceWeights(p).map((weight) => {
    const neutered = computeRation({ goal: 'maintenir', weight, neutered: true, activity: 'normale', kcalPer100g: kcal100 })
    const intact = computeRation({ goal: 'maintenir', weight, neutered: false, activity: 'normale', kcalPer100g: kcal100 })
    return { weight, kcalNeutered: neutered.kcal, gramsNeutered: neutered.grams, kcalIntact: intact.kcal, gramsIntact: intact.grams }
  })
}

// Bouton marchand : Amazon quand l'ASIN est connu (identifiant Partenaires dans AMAZON_PARTNER_TAG), sinon la page de la marque.
export function merchantLink(p) {
  const tag = process.env.AMAZON_PARTNER_TAG
  if (p.amazon_asin) {
    const url = `https://www.amazon.fr/dp/${p.amazon_asin}${tag ? `?tag=${encodeURIComponent(tag)}` : ''}`
    return { url, label: 'Voir sur Amazon', affiliate: Boolean(tag), rel: tag ? 'sponsored nofollow noopener noreferrer' : 'nofollow noopener noreferrer' }
  }
  return { url: p.source_url, label: 'Voir la fiche du fabricant', affiliate: false, rel: 'nofollow noopener noreferrer' }
}

export function similarProducts(p, n = 3) {
  const seg = segment(p).filter((q) => q.slug !== p.slug)
  const score = (q) =>
    (q.sizes.some((s) => p.sizes.includes(s)) ? 2 : 0) +
    (isWeightCare(q) === isWeightCare(p) ? 2 : 0) +
    (q.grain_free === p.grain_free ? 1 : 0) +
    (q.brand !== p.brand ? 1 : 0) -
    Math.abs(q.kcal_per_kg - p.kcal_per_kg) / 1000
  return seg.sort((a, b) => score(b) - score(a)).slice(0, n)
}

export function selectionsFor(p) {
  return activeSelections().filter((s) => s.test(p))
}

export function cerealsText(p) {
  if (p.grain_free) return 'Sans céréales'
  return `Céréales : ${p.cereals.join(', ')}`
}

export function brands() {
  return [...new Set(CROQUETTES.map((p) => p.brand))].sort((a, b) => a.localeCompare(b, 'fr'))
}

function sizeLabel(p) {
  if (p.sizes.includes('tous')) return 'toutes tailles'
  const names = { mini: 'petite', moyen: 'moyenne', grand: 'grande', 'géant': 'très grande' }
  const s = p.sizes.map((x) => names[x]).filter(Boolean)
  return `taille ${s.length > 1 ? `${s.slice(0, -1).join(', ')} et ${s[s.length - 1]}` : s[0]}`
}
export { sizeLabel }

/** Lignes du tableau comparatif (données sérialisables pour le composant client). */
export function tableRows(list) {
  return list.map((p) => ({
    slug: p.slug,
    href: productPath(p),
    name: fullName(p),
    brand: p.brand,
    ageLabel: AGE_LABELS[p.age],
    sizeLabel: sizeLabel(p),
    protein: p.protein,
    fat: p.fat,
    fibre: p.fibre,
    kcal100: kcalPer100g(p),
    cereals: p.grain_free ? 'Sans' : p.cereals.slice(0, 3).join(', ') + (p.cereals.length > 3 ? '…' : ''),
    flags: Object.fromEntries(FILTER_GROUPS.map((g) => [g.key, g.options.filter((o) => o.test(p)).map((o) => o.key)])),
  }))
}

export function clientGroups() {
  return FILTER_GROUPS.map((g) => ({ key: g.key, label: g.label, options: g.options.map(({ key, label }) => ({ key, label })) }))
}

// Sources d'autorité citées par les pages du comparateur
export const COMPARATEUR_SOURCES = {
  reglement: {
    label: 'Règlement (CE) n° 767/2009 sur la mise sur le marché et l’utilisation des aliments pour animaux, annexe VII, chapitre II (constituants analytiques des aliments pour animaux familiers), version consolidée',
    url: 'https://www.legislation.gov.uk/eur/2009/767/annex/VII/chapter/2/division/1',
  },
  wsava: {
    label: 'WSAVA Global Nutrition Committee – Guidelines on selecting pet foods (mise à jour 2021)',
    url: 'https://wsava.org/wp-content/uploads/2021/04/Selecting-a-pet-food-for-your-pet-updated-2021_WSAVA-Global-Nutrition-Toolkit.pdf',
  },
  fda: {
    label: 'FDA (Food and Drug Administration) – FDA Investigation into Potential Link between Certain Diets and Canine Dilated Cardiomyopathy (mise à jour du 23/12/2022)',
    url: 'https://www.fda.gov/animal-veterinary/outbreaks-and-advisories/fda-investigation-potential-link-between-certain-diets-and-canine-dilated-cardiomyopathy',
  },
}

// Guides du blog liés depuis le comparateur (bloc « Nos guides pour aller plus loin »).
const GUIDE = {
  quantite: 'quantite-croquettes-chien-calculer-ration',
  rpc: 'rpc-chien-calcul-rapport-protido-calorique',
  maigrir: 'faire-maigrir-son-chien-programme-8-semaines',
  surpoids: 'surpoids-chien-dangers',
  senior: 'chien-senior-adapter-exercice-alimentation-apres-7-ans',
  poidsRace: 'poids-ideal-chien-race-tableau-complet',
  sterilisation: 'sterilisation-chien-prise-de-poids-ration',
}
export const HUB_GUIDES = [GUIDE.quantite, GUIDE.rpc, GUIDE.maigrir, GUIDE.poidsRace]
const SELECTION_GUIDES = {
  sterilise: [GUIDE.sterilisation, GUIDE.surpoids, GUIDE.maigrir],
  senior: [GUIDE.senior, GUIDE.quantite, GUIDE.rpc],
  'petit-chien': [GUIDE.poidsRace, GUIDE.quantite, GUIDE.rpc],
  'grand-chien': [GUIDE.poidsRace, GUIDE.quantite, GUIDE.rpc],
}
export function selectionGuides(s) {
  return SELECTION_GUIDES[s.slug] || [GUIDE.quantite, GUIDE.rpc, GUIDE.maigrir]
}
export function productGuides(p) {
  const first = []
  if (p.sterilised) first.push(GUIDE.sterilisation)
  if (p.sterilised || p.light) first.push(GUIDE.maigrir, GUIDE.surpoids)
  if (p.age === 'senior') first.push(GUIDE.senior)
  return [...first, GUIDE.quantite, GUIDE.rpc, GUIDE.maigrir].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3)
}
