// Comparateur de croquettes : logique commune (sélections, calculs, textes générés depuis les données).
// Aucune donnée ici : tout vient de data/croquettes.js, relevé sur les fiches officielles des fabricants.

import { BRANDS, CROQUETTES } from '@/data/croquettes'
import { computeRation } from '@/lib/ration'

export const COMPARATEUR_PATH = '/comparateur/croquettes-chien'
export const METHODOLOGIE_PATH = '/comparateur/methodologie'
export const RPC_ARTICLE = '/blog/rpc-chien-calcul-rapport-protido-calorique'
export const RATION_PATH = '/calculateur-ration-chien'

// Une sélection n'est publiée (page et liens) qu'à partir de ce nombre de références :
// en dessous, la page serait trop mince. Les filtres du comparateur restent disponibles.
export const MIN_SELECTION = 4

export const AGE_LABELS = { chiot: 'Chiot', adulte: 'Adulte', senior: 'Senior', tous: 'Tous âges' }
export const SIZE_LABELS = {
  mini: 'Petit chien',
  moyen: 'Chien moyen',
  grand: 'Grand chien',
  'moyen-grand': 'Moyen et grand chien',
  toutes: 'Toutes tailles',
}

export function fmtNum(n, digits = 1) {
  if (n === null || n === undefined) return '—'
  return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: digits, minimumFractionDigits: 0 })
}

export function getBrand(key) {
  return BRANDS.find((b) => b.key === key)
}

export function productPath(p) {
  return `${COMPARATEUR_PATH}/${p.slug}`
}

export function getProductBySlug(slug) {
  return CROQUETTES.find((p) => p.slug === slug)
}

// RPC (rapport protido-calorique) : grammes de protéines pour 1 000 kcal.
export function rpc(p) {
  return Math.round((p.analytic.protein * 10000) / p.kcalPerKg)
}

export function kcalPer100g(p) {
  return Math.round(p.kcalPerKg / 10)
}

export function isPuppy(p) {
  return p.age === 'chiot'
}

export function tags(p) {
  const t = []
  if (p.sterilised) t.push('Stérilisé')
  if (p.light) t.push('Light')
  if (p.grainFree) t.push('Sans céréales')
  if (p.hypoallergenic) t.push('Peau ou estomac sensible')
  return t
}

// Classement par défaut : RPC décroissant, puis nom. Critère unique et public, jamais la commission.
export function sortByRpc(list) {
  return [...list].sort((a, b) => rpc(b) - rpc(a) || a.name.localeCompare(b.name, 'fr'))
}

// ---- Sélections ----
const BASE_SELECTIONS = [
  {
    slug: 'sans-cereales',
    label: 'Sans céréales',
    h1: 'Croquettes chien sans céréales',
    query: 'croquettes chien sans céréales',
    test: (p) => p.grainFree,
    criterion: 'la marque écrit « sans céréales » (ou « grain free ») sur la fiche officielle du produit',
    intro: 'Les croquettes sans céréales remplacent le blé, le maïs ou le riz par d’autres sources d’amidon, souvent la pomme de terre, la patate douce ou les pois. Ce n’est pas un gage de qualité en soi : compare surtout les protéines pour 1 000 kcal et l’énergie, qui changent la ration.',
  },
  {
    slug: 'chiot',
    label: 'Chiot',
    h1: 'Croquettes chiot',
    query: 'croquettes chiot',
    test: (p) => p.age === 'chiot',
    criterion: 'la marque présente le produit pour les chiots (croissance)',
    intro: 'Un chiot a besoin d’un aliment formulé pour la croissance, adapté à sa taille adulte. Les rations varient avec l’âge : pour un chiot, suis le tableau du fabricant et pèse-le chaque semaine.',
  },
  {
    slug: 'petit-chien',
    label: 'Petit chien',
    h1: 'Croquettes pour petit chien',
    query: 'croquettes petit chien',
    test: (p) => p.size === 'mini',
    criterion: 'la marque destine le produit aux chiens de petite taille (en général jusqu’à 10 kg adulte)',
    intro: 'Les gammes pour petit chien ont des croquettes plus petites et sont souvent plus riches en énergie : à poids égal, la ration en grammes peut changer nettement d’une référence à l’autre.',
  },
  {
    slug: 'grand-chien',
    label: 'Grand chien',
    h1: 'Croquettes pour grand chien',
    query: 'croquettes grand chien',
    test: (p) => p.size === 'grand' || p.size === 'moyen-grand',
    criterion: 'la marque destine le produit aux chiens de grande taille, ou aux chiens moyens et grands',
    intro: 'Pour un grand chien, quelques dizaines de kcal par kilo d’écart entre deux croquettes représentent vite plusieurs dizaines de grammes par jour : la ration calculée sur chaque fiche t’aide à comparer.',
  },
  {
    slug: 'sterilise',
    label: 'Stérilisé',
    h1: 'Croquettes chien stérilisé',
    query: 'croquettes chien stérilisé',
    test: (p) => p.sterilised,
    criterion: 'la marque présente le produit pour les chiens stérilisés',
  },
  {
    slug: 'hypoallergeniques',
    label: 'Peau ou estomac sensible',
    h1: 'Croquettes hypoallergéniques pour chien',
    query: 'croquettes hypoallergéniques chien',
    test: (p) => p.hypoallergenic,
    criterion: 'la marque présente le produit comme hypoallergénique, ou pour les peaux ou estomacs sensibles',
  },
  {
    slug: 'light',
    label: 'Light',
    h1: 'Croquettes light pour chien',
    query: 'croquettes light chien',
    test: (p) => p.light,
    criterion: 'la marque présente le produit comme light ou pour le contrôle du poids',
  },
  {
    slug: 'senior',
    label: 'Senior',
    h1: 'Croquettes chien senior',
    query: 'croquettes chien senior',
    test: (p) => p.age === 'senior',
    criterion: 'la marque présente le produit pour les chiens âgés',
  },
]

const BRAND_SELECTIONS = BRANDS.map((b) => ({
  slug: b.key,
  label: b.name,
  h1: `Croquettes ${b.name} pour chien`,
  query: `croquettes ${b.name.toLowerCase()}`,
  brand: b.key,
  test: (p) => p.brand === b.key,
  criterion: `le produit est une croquette pour chien de la marque ${b.name}`,
  intro: `Les références ${b.name} du comparateur, avec leur composition et leur énergie relevées sur le site officiel de la marque (${b.maker}).`,
}))

export const ALL_SELECTIONS = [...BASE_SELECTIONS, ...BRAND_SELECTIONS]

export function selectionProducts(sel) {
  return sortByRpc(CROQUETTES.filter(sel.test))
}

// Sélections publiées : assez de références pour une page utile.
export const SELECTIONS = ALL_SELECTIONS.filter((s) => CROQUETTES.filter(s.test).length >= MIN_SELECTION)

export function getSelectionBySlug(slug) {
  return SELECTIONS.find((s) => s.slug === slug)
}

export function selectionPath(sel) {
  return `${COMPARATEUR_PATH}/${sel.slug}`
}

export function brandSelection(p) {
  return SELECTIONS.find((s) => s.brand === p.brand)
}

// Filtres du comparateur (côté client), y compris ceux qui n'ont pas encore de page.
export const FILTER_GROUPS = [
  { key: 'age', label: 'Âge', options: [['chiot', 'Chiot'], ['adulte', 'Adulte'], ['senior', 'Senior']] },
  { key: 'size', label: 'Taille', options: [['mini', 'Petit chien'], ['moyen', 'Chien moyen'], ['grand', 'Grand chien']] },
  { key: 'need', label: 'Besoin', options: [['sterilised', 'Stérilisé'], ['light', 'Light'], ['grainFree', 'Sans céréales'], ['hypoallergenic', 'Peau ou estomac sensible']] },
]

// ---- Statistiques du marché (calculées sur le lot publié) ----
function median(values) {
  const v = [...values].sort((a, b) => a - b)
  const m = Math.floor(v.length / 2)
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2
}

export function stats(list = CROQUETTES) {
  const prot = list.map((p) => p.analytic.protein)
  const fat = list.map((p) => p.analytic.fat)
  const kcal = list.map((p) => p.kcalPerKg)
  const r = list.map(rpc)
  const byRpc = sortByRpc(list)
  return {
    count: list.length,
    brands: new Set(list.map((p) => p.brand)).size,
    protein: { min: Math.min(...prot), max: Math.max(...prot), median: median(prot) },
    fat: { min: Math.min(...fat), max: Math.max(...fat), median: median(fat) },
    kcal: { min: Math.min(...kcal), max: Math.max(...kcal), median: median(kcal) },
    rpc: { min: Math.min(...r), max: Math.max(...r), median: median(r) },
    top: byRpc[0],
    bottom: byRpc[byRpc.length - 1],
    grainFree: list.filter((p) => p.grainFree).length,
  }
}

// ---- Ration ----
const WEIGHTS = {
  mini: [2, 4, 6, 8, 10],
  moyen: [10, 15, 20, 25],
  grand: [25, 30, 40, 50],
  'moyen-grand': [10, 20, 30, 40, 50],
  toutes: [5, 10, 20, 30, 40],
}

export function rationGrams(p, weight, neutered, activity = 'normale') {
  const r = computeRation({ weight, goal: 'maintenir', neutered, activity, kcalPer100g: p.kcalPerKg / 10 })
  return r.errors.length ? null : r.grams
}

export function rationTable(p) {
  return WEIGHTS[p.size].map((w) => ({
    weight: w,
    intact: rationGrams(p, w, false),
    neutered: rationGrams(p, w, true),
  }))
}

export function referenceWeight(p) {
  const w = WEIGHTS[p.size]
  return w[Math.floor((w.length - 1) / 2)]
}

// ---- Produits proches : même âge, taille compatible, RPC le plus proche ----
export function relatedProducts(p, n = 3) {
  const sizeOk = (q) => q.size === p.size || q.size === 'toutes' || p.size === 'toutes'
    || (p.size === 'moyen-grand' && (q.size === 'moyen' || q.size === 'grand'))
    || (q.size === 'moyen-grand' && (p.size === 'moyen' || p.size === 'grand'))
  const others = CROQUETTES.filter((q) => q.slug !== p.slug)
  const score = (q) => (q.age === p.age ? 0 : 1000) + (sizeOk(q) ? 0 : 500) + (q.brand === p.brand ? 50 : 0) + Math.abs(rpc(q) - rpc(p))
  return [...others].sort((a, b) => score(a) - score(b)).slice(0, n)
}

// ---- Lien marchand ----
// Amazon seulement si l'ASIN a été vérifié ; l'identifiant de suivi vient de la variable d'environnement
// AMAZON_PARTNER_TAG (Vercel). Sans ASIN : fiche officielle du fabricant, sans aucun identifiant.
export function buyLink(p) {
  if (p.asin) {
    const tag = process.env.AMAZON_PARTNER_TAG
    return {
      href: `https://www.amazon.fr/dp/${p.asin}${tag ? `?tag=${encodeURIComponent(tag)}` : ''}`,
      label: 'Voir sur Amazon',
      affiliate: Boolean(tag),
      rel: tag ? 'sponsored nofollow noopener noreferrer' : 'nofollow noopener noreferrer',
    }
  }
  const brand = getBrand(p.brand)
  return {
    href: p.url,
    label: p.brand === 'nath' ? 'Voir la fiche sur animalis.com' : `Voir la fiche ${brand.name}`,
    affiliate: false,
    rel: 'noopener noreferrer',
  }
}

export const AMAZON_DISCLOSURE = 'En tant que Partenaire Amazon, Canymo réalise un bénéfice sur les achats remplissant les conditions requises.'

// ---- Textes ----
// Découpe la composition sur les virgules et points-virgules hors parenthèses.
export function splitIngredients(text) {
  const parts = []
  let depth = 0
  let cur = ''
  for (const ch of text) {
    if (ch === '(') depth++
    if (ch === ')') depth = Math.max(0, depth - 1)
    if ((ch === ',' || ch === ';') && depth === 0) {
      if (cur.trim()) parts.push(cur.trim())
      cur = ''
    } else {
      cur += ch
    }
  }
  if (cur.trim()) parts.push(cur.trim())
  return parts
}

function lowerFirst(s) {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

export function productH1(p) {
  return `${p.name} : composition, kcal et ration`
}

export function productDescription(p) {
  const a = p.analytic
  return `${p.name} : ${fmtNum(a.protein)} % de protéines, ${fmtNum(a.fat)} % de matières grasses, ${fmtNum(p.kcalPerKg, 0)} kcal/kg, composition complète et ration en grammes par jour selon le poids de ton chien. Données du fabricant.`
}

export function directAnswer(p) {
  const a = p.analytic
  const w = referenceWeight(p)
  const base = `${p.name} apporte ${fmtNum(a.protein)} % de protéines et ${fmtNum(a.fat)} % de matières grasses pour ${fmtNum(p.kcalPerKg, 0)} kcal par kilo, soit ${rpc(p)} g de protéines pour 1 000 kcal.`
  if (isPuppy(p)) {
    return `${base} C’est un aliment pour chiot : sa ration dépend de l’âge et du poids adulte attendu, suis le tableau du fabricant.`
  }
  return `${base} Un chien adulte de ${w} kg, non stérilisé et d’activité normale, en mange environ ${rationGrams(p, w, false)} g par jour.`
}

export function productFaq(p) {
  const brand = getBrand(p.brand)
  const a = p.analytic
  const s = stats()
  const faq = []
  if (!isPuppy(p)) {
    const w = referenceWeight(p)
    faq.push({
      question: `Combien de ${p.name} donner par jour ?`,
      answer: `Avec ${fmtNum(p.kcalPerKg, 0)} kcal par kilo, un chien adulte de ${w} kg d’activité normale en mange environ ${rationGrams(p, w, false)} g par jour, ou ${rationGrams(p, w, true)} g s’il est stérilisé. Le tableau de cette page donne la ration pour d’autres poids ; ajuste ensuite selon l’évolution de sa silhouette.`,
    })
  } else {
    faq.push({
      question: `Combien de ${p.name} donner par jour ?`,
      answer: 'Pour un chiot, la ration change avec l’âge et le poids adulte attendu : suis le tableau de rationnement imprimé sur le sac et pèse ton chiot chaque semaine. Notre outil de poids adulte du chiot t’aide à estimer ce poids.',
    })
  }
  faq.push({
    question: `Quelle est la composition de ${p.name} ?`,
    answer: `Selon la fiche officielle, les premiers ingrédients sont : ${splitIngredients(p.ingredients).slice(0, 3).join(', ')}${p.ingredientsLang === 'en' ? ' (fiche en anglais)' : ''}. La teneur en protéines est de ${fmtNum(a.protein)} % (médiane du comparateur : ${fmtNum(s.protein.median)} %) et l’énergie de ${fmtNum(p.kcalPerKg, 0)} kcal/kg.`,
  })
  faq.push({
    question: `${p.name} est-il sans céréales ?`,
    answer: p.grainFree
      ? `Oui : ${brand.name} présente ce produit comme sans céréales sur sa fiche officielle.`
      : `${brand.name} ne le présente pas comme sans céréales. La liste complète des ingrédients figure plus haut sur cette page.`,
  })
  faq.push({
    question: `Pour quel chien ${p.name} est-il fait ?`,
    answer: `D’après le fabricant : « ${p.sizeQuote} »${tags(p).length ? `. Revendications : ${tags(p).join(', ').toLowerCase()}` : ''}.`,
  })
  return faq
}

export function listFacts(p) {
  return `${fmtNum(p.analytic.protein)} % protéines · ${fmtNum(p.kcalPerKg, 0)} kcal/kg · ${rpc(p)} g/1 000 kcal`
}

export function selectionTitle(sel, n) {
  return `${sel.h1} : ${n} références comparées`
}

export function selectionFaq(sel, list) {
  const s = stats(list)
  const faq = [
    {
      question: `Quelles ${lowerFirst(sel.h1)} ont le plus de protéines ?`,
      answer: `Rapportées à l’énergie, ${s.top.name} arrive en tête avec ${rpc(s.top)} g de protéines pour 1 000 kcal, et ${s.bottom.name} ferme la marche avec ${rpc(s.bottom)} g. En pourcentage brut, les teneurs vont de ${fmtNum(s.protein.min)} à ${fmtNum(s.protein.max)} %.`,
    },
    {
      question: 'Comment ces références ont-elles été choisies ?',
      answer: `Une référence figure ici quand ${sel.criterion}. Toutes les données viennent des fiches officielles des fabricants ; le classement suit les protéines pour 1 000 kcal, sans aucune note ni commission.`,
    },
    {
      question: 'Quelle quantité donner par jour ?',
      answer: list.every(isPuppy)
        ? `Pour un chiot, la ration change avec l’âge et le poids adulte attendu : suis le tableau du fabricant et pèse-le chaque semaine. L’énergie de ces croquettes va de ${fmtNum(s.kcal.min, 0)} à ${fmtNum(s.kcal.max, 0)} kcal/kg, ce qui fait varier la quantité d’une référence à l’autre.`
        : `Elle dépend de l’énergie des croquettes : sur cette sélection, elle va de ${fmtNum(s.kcal.min, 0)} à ${fmtNum(s.kcal.max, 0)} kcal/kg. Chaque fiche pour chien adulte donne la ration en grammes selon le poids, et le calculateur de ration l’adapte à ton chien.`,
    },
  ]
  return faq
}

// Lignes du tableau (données sérialisables pour le composant client).
export function tableRows(list) {
  return list.map((p) => ({
    slug: p.slug,
    href: productPath(p),
    name: p.name,
    brand: p.brand,
    age: p.age,
    size: p.size,
    ageLabel: AGE_LABELS[p.age],
    sizeLabel: SIZE_LABELS[p.size],
    tags: tags(p),
    sterilised: p.sterilised,
    light: p.light,
    grainFree: p.grainFree,
    hypoallergenic: p.hypoallergenic,
    rpc: rpc(p),
    protein: p.analytic.protein,
    fat: p.analytic.fat,
    fibre: p.analytic.fibre,
    kcal: p.kcalPerKg,
  }))
}
