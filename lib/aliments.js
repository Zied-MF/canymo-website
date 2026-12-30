import { ALIMENTS, ALIMENTS_GENERAL, ALIMENTS_UPDATED } from '@/data/aliments'
import { computeRation, TREATS_SHARE } from '@/lib/ration'

export const ALIMENTS_PATH = '/aliments'
export const TOXIC_ARTICLE = '/blog/aliments-toxiques-chien-liste-complete'

export const VERDICTS = {
  oui: { label: 'Oui', short: 'Oui', color: '#2D6444', bg: '#e8f0ea' },
  moderation: { label: 'Oui, avec modération', short: 'Avec modération', color: '#7a5a10', bg: '#f7efd9' },
  non: { label: 'Déconseillé', short: 'Déconseillé', color: '#9a4a12', bg: '#fbe9dc' },
  toxique: { label: 'Non, toxique', short: 'Toxique', color: '#a11d1d', bg: '#fbe1e1' },
}

export const FAMILY_LABELS = {
  fruit: 'Fruit',
  legume: 'Légume',
  sucrerie: 'Sucrerie',
  oleagineux: 'Oléagineux',
  cereale: 'Céréale',
  animal: 'Produit animal',
}

export const ALIMENT_FILTERS = [
  { key: 'tous', label: 'Tous les aliments', test: () => true },
  { key: 'autorises', label: 'Autorisés', test: (a) => a.verdict === 'oui' || a.verdict === 'moderation' },
  { key: 'interdits', label: 'Déconseillés ou toxiques', test: (a) => a.verdict === 'non' || a.verdict === 'toxique' },
  { key: 'fruits', label: 'Fruits', test: (a) => a.family === 'fruit' },
  { key: 'legumes', label: 'Légumes', test: (a) => a.family === 'legume' },
  { key: 'autres', label: 'Oléagineux, céréales, œufs…', test: (a) => ['oleagineux', 'cereale', 'animal'].includes(a.family) },
]

// Gabarits de référence du tableau des quantités
export const REFERENCE_WEIGHTS = [5, 10, 20, 30, 40]

// Nom court et numéro des centres antipoison vétérinaires
export const POISON_CENTERS = ALIMENTS_GENERAL.poisonCenters.map((c) => ({
  ...c,
  short: c.full.includes('CNITV') ? 'CNITV (Lyon)' : 'CAPAE-Ouest (Nantes)',
}))

export function alimentPath(a) {
  return `${ALIMENTS_PATH}/${a.slug}`
}

/** Date de mise à jour d'une fiche : la sienne si elle en a une, sinon celle du lot 1 */
export function alimentUpdated(a) {
  return a.updated || ALIMENTS_UPDATED
}

/** Dernière mise à jour du silo (hub, sitemap) */
export const ALIMENTS_LAST_UPDATED = ALIMENTS.reduce((d, a) => (alimentUpdated(a) > d ? alimentUpdated(a) : d), ALIMENTS_UPDATED)

export function getAlimentBySlug(slug) {
  return ALIMENTS.find((a) => a.slug === slug) || null
}

export function isAllowed(a) {
  return a.verdict === 'oui' || a.verdict === 'moderation'
}

export function fmtNum(n, digits = 1) {
  return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: digits })
}

export function h1(a) {
  return `Mon chien peut-il manger ${a.partitive} ?`
}

export function seoTitle(a) {
  return `${a.name} et chien : peut-il en manger ? Dose et risques`
}

/** Besoin quotidien d'un chien adulte stérilisé, d'activité normale (lib/ration.js) */
export function dailyKcal(weight) {
  return computeRation({ goal: 'maintenir', weight, neutered: true, activity: 'normale', treats: false }).kcal
}

/**
 * Quantité maximale par jour selon la règle des 10 % (friandises ≤ 10 % des calories) :
 * besoin quotidien × 10 % ÷ calories de l'aliment. Arrondi à 5 g (à 1 g sous 20 g).
 */
export function maxGrams(a, weight) {
  const g = (dailyKcal(weight) * TREATS_SHARE) / a.kcal.value * 100
  return g < 20 ? Math.max(1, Math.round(g)) : Math.round(g / 5) * 5
}

export function doseTable(a) {
  return REFERENCE_WEIGHTS.map((w) => ({ weight: w, kcal: dailyKcal(w), grams: maxGrams(a, w) }))
}

/**
 * Chocolat : quantité qui apporte une dose donnée de méthylxanthines (Merck Veterinary Manual).
 * grammes = dose (mg/kg) × poids (kg) ÷ teneur (mg/g). On prend la teneur haute quand la source donne une fourchette.
 */
export function chocolateTable(a) {
  const types = (a.toxicity?.content || []).filter((c) => c.mgPer100g >= 100)
  const doses = [
    { dose: 20, label: 'Premiers signes (vomissements, diarrhée)' },
    { dose: 60, label: 'Convulsions possibles' },
  ]
  return {
    types,
    doses,
    rows: REFERENCE_WEIGHTS.map((w) => ({
      weight: w,
      cells: doses.map((d) => types.map((t) => {
        const g = (d.dose * w) / (t.mgPer100g / 100)
        return g < 10 ? Math.round(g * 10) / 10 : Math.round(g)
      })),
    })),
  }
}

function lowerFirst(s) {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

function endDot(s) {
  return /[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`
}

/** Réponse directe sous le H1 */
export function directAnswer(a) {
  const v = VERDICTS[a.verdict]
  if (a.verdict === 'toxique') {
    return `${v.label}. ${a.verdictText} Si ton chien en a mangé, appelle ton vétérinaire sans attendre.`
  }
  // La limite propre à l'aliment, sauf quand elle ne fait que répéter la règle des 10 %
  const limit = a.limit && !a.limit.text.includes('10 %') ? ` ${endDot(a.limit.text)}` : ''
  return `${v.label}. ${a.verdictText}${limit}`
}

export function whatToDo(a) {
  if (a.verdict === 'toxique') {
    return ALIMENTS_GENERAL.firstAid
  }
  return null
}

/** Questions fréquentes (texte brut, réutilisé pour FAQPage) */
export function alimentFaq(a) {
  const items = []
  const v = VERDICTS[a.verdict]
  items.push({ question: h1(a), answer: `${v.label}. ${a.verdictText}` })
  if (isAllowed(a)) {
    const t = doseTable(a)
    items.push({
      question: `Quelle quantité ${a.of} donner à mon chien ?`,
      answer: `${a.limit ? `${endDot(a.limit.text)} ` : ''}En calories, les friandises ne doivent pas dépasser 10 % de la journée (WSAVA, AAHA) : avec ${fmtNum(a.kcal.value, 0)} kcal pour 100 g, le plafond est de ${t[1].grams} g par jour pour un chien de 10 kg et ${t[3].grams} g pour un chien de 30 kg, sans aucune autre friandise. C’est un plafond, pas une ration conseillée : commence par quelques petits morceaux, car un excès donne vite des troubles digestifs.`,
    })
  } else if (a.slug === 'chocolat') {
    items.push({
      question: 'Quelle quantité de chocolat est dangereuse pour un chien ?',
      answer: 'Les premiers signes apparaissent dès 20 mg de méthylxanthines par kilo de poids, les effets sur le cœur vers 40 à 50 mg/kg et les convulsions à partir de 60 mg/kg (Merck Veterinary Manual). Plus le chocolat est noir, moins il en faut : le cacao en poudre et le chocolat à cuire sont les plus dangereux, le chocolat blanc en contient très peu.',
    })
  } else if (a.toxicity?.noSafeDose) {
    items.push({
      question: `Quelle quantité ${a.of} est dangereuse pour un chien ?`,
      answer: 'Aucune quantité n’est reconnue sans danger : la sensibilité varie beaucoup d’un chien à l’autre et quelques grains ont suffi à provoquer une insuffisance rénale chez certains chiens. Toute ingestion se traite comme une urgence.',
    })
  }
  if (a.symptoms.length) {
    items.push({
      question: isAllowed(a)
        ? 'Quels symptômes doivent m’alerter ?'
        : `Quels sont les symptômes si mon chien a mangé ${a.partitive} ?`,
      answer: `Les signes décrits par les sources vétérinaires : ${a.symptoms.join(', ')}.${a.toxicity?.onset ? ` Délai : ${endDot(lowerFirst(a.toxicity.onset))}` : ''}`,
    })
  }
  if (a.verdict === 'toxique') {
    const c = POISON_CENTERS
    items.push({
      question: `Que faire si mon chien a mangé ${a.partitive} ?`,
      answer: `Appelle ton vétérinaire sans attendre, même si ton chien semble aller bien. Ne le fais pas vomir toi-même. Note ce qu’il a avalé, combien et à quelle heure, et garde l’emballage. Les centres antipoison vétérinaires répondent aussi ${c[0].hours} : ${c.map((x) => `${x.short} au ${x.phone}`).join(', ')}.`,
    })
  } else if (a.partsToAvoid.length) {
    items.push({
      question: 'Que faire si mon chien a avalé une partie à éviter ?',
      answer: `Parties à ne pas donner : ${a.partsToAvoid.map((p) => p.part).join(', ')}. S’il en a avalé, surveille-le de près et appelle ton vétérinaire s’il vomit, a de la diarrhée, semble abattu ou a du mal à faire ses selles.`,
    })
  }
  return items
}

/** 3 aliments proches : même famille et verdict comparable */
export function relatedAliments(a, count = 3) {
  const rank = { oui: 0, moderation: 1, non: 2, toxique: 3 }
  return ALIMENTS.filter((x) => x.slug !== a.slug)
    .map((x, i) => ({ x, i, s: (x.family === a.family ? 2 : 0) + (Math.abs(rank[x.verdict] - rank[a.verdict]) <= 1 ? 1 : 0) }))
    .sort((p, q) => q.s - p.s || p.i - q.i)
    .slice(0, count)
    .map(({ x }) => x)
}

/** Sources dédoublonnées, dans l'ordre de la page */
export function alimentSources(a) {
  const list = []
  const add = (label, url) => {
    if (url && label && !list.some((s) => s.url === url)) list.push({ label, url })
  }
  a.verdictSources.forEach((s) => add(s.label, s.url))
  a.partsToAvoid.forEach((p) => add(p.source, p.url))
  a.risks.forEach((r) => add(r.source, r.url))
  if (a.symptomsSource) add(a.symptomsSource.label, a.symptomsSource.url)
  if (a.toxicity) add(a.toxicity.source, a.toxicity.url)
  if (a.limit) add(a.limit.source, a.limit.url)
  if (a.kcal) add(`${a.kcal.source} (calories)`, a.kcal.url)
  if (isAllowed(a)) ALIMENTS_GENERAL.treatsRule.forEach((s) => add(s.label, s.url))
  if (a.verdict === 'toxique') {
    POISON_CENTERS.forEach((c) => add(c.full, c.url))
    ALIMENTS_GENERAL.firstAid.forEach((s) => add(s.label, s.url))
  }
  return list
}
