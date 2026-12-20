import { RACES } from '@/data/races'
import { ACTIVITY_LEVELS, DEFAULT_KCAL_PER_100G, computeRation } from '@/lib/ration'

export const RACES_PATH = '/races'

export const SIZE_LABELS = {
  petit: 'Petite taille',
  moyen: 'Taille moyenne',
  grand: 'Grande taille',
  geant: 'Très grande taille',
}

// Filtres du hub /races (petite taille, grande taille, puis fonctions)
export const RACE_FILTERS = [
  { key: 'tous', label: 'Toutes les races', test: () => true },
  { key: 'petite-taille', label: 'Petite taille', test: (r) => r.size === 'petit' },
  { key: 'grande-taille', label: 'Grande taille', test: (r) => r.size === 'grand' || r.size === 'geant' },
  { key: 'chasse', label: 'Chiens de chasse', test: (r) => r.groups.includes('chasse') },
  { key: 'berger', label: 'Chiens de berger', test: (r) => r.groups.includes('berger') },
  { key: 'garde', label: 'Chiens de garde', test: (r) => r.groups.includes('garde') },
]

export function racePath(race) {
  return `${RACES_PATH}/${race.slug}`
}

export function getRaceBySlug(slug) {
  return RACES.find((r) => r.slug === slug) || null
}

// 12.5 -> "12,5" ; 13 -> "13"
export function fmtNum(n, digits = 1) {
  return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: digits })
}

// [a, b] -> "a à b kg" ; [a, a] -> "environ a kg" ; [a, null] -> "au moins a kg"
export function fmtRange(range, unit) {
  if (!range) return null
  const [a, b] = range
  if (b === null || b === undefined) return `au moins ${fmtNum(a)} ${unit}`
  if (a === b) return `environ ${fmtNum(a)} ${unit}`
  return `${fmtNum(a)} à ${fmtNum(b)} ${unit}`
}

function sameRange(a, b) {
  return a && b && a[0] === b[0] && a[1] === b[1]
}

// Poids d'un sexe, selon le type de donnée (standard, poids moyen, minimum, poids observé)
export function weightText(race, sex) {
  const w = race.weight
  const range = w[sex]
  if (w.kind === 'observe') return `${fmtNum(range[0])} kg (médiane observée)`
  return fmtRange(range, 'kg')
}

// Poids de référence (kg) utilisé pour la ration type
export function referenceWeight(race, sex) {
  const [a, b] = race.weight[sex]
  if (b === null || b === undefined) return a
  return Math.round(((a + b) / 2) * 2) / 2
}

/** Phrase de poids, réutilisée sous le H1 et dans la FAQ */
export function weightSentence(race) {
  const w = race.weight
  const Name = `Un ${race.lower}`
  if (w.kind === 'observe') {
    return `Aucun standard ne fixe le poids du ${race.lower} : au Royaume-Uni, le poids adulte médian relevé est de ${fmtNum(w.male[0])} kg chez le mâle et de ${fmtNum(w.female[0])} kg chez la femelle (${w.source}).`
  }
  if (w.kind === 'minimum') {
    return `${Name} mâle adulte pèse au moins ${fmtNum(w.male[0])} kg et une femelle au moins ${fmtNum(w.female[0])} kg, selon le ${w.source}.`
  }
  const src = /^(standard|tableau)/i.test(w.source) ? `le ${w.source.replace(/^Standard/, 'standard')}` : w.source
  if (sameRange(w.male, w.female)) {
    return `${Name} adulte pèse ${fmtRange(w.male, 'kg')}, mâle comme femelle, selon ${src}.`
  }
  return `${Name} mâle adulte pèse ${fmtRange(w.male, 'kg')} et une femelle ${fmtRange(w.female, 'kg')}, selon ${src}.`
}

const MEASURE_LABELS = {
  mediane: 'âge médian au décès',
  naissance: 'espérance de vie à la naissance',
  moyenne: 'âge moyen au décès',
}

export function measureLabel(measure) {
  return MEASURE_LABELS[measure] || measure
}

/** Phrase d'espérance de vie */
export function lifespanSentence(race) {
  const l = race.lifespan
  if (!l) return null
  if (l.measure === 'categorie') {
    return `Le Royal Kennel Club indique une espérance de vie de ${l.label} pour le ${race.lower} ; aucune étude vétérinaire publiée ne donne encore de chiffre précis pour la race.`
  }
  const who = l.variety ? `du ${l.variety}` : `du ${race.lower}`
  const where = l.country === 'Angleterre' ? 'en Angleterre' : l.country === 'Suisse' ? 'en Suisse' : 'au Royaume-Uni'
  if (l.measure === 'naissance') {
    return `L’espérance de vie à la naissance ${who} est de ${fmtNum(l.value)} ans ${where} (${l.source}).`
  }
  return `L’âge médian au décès ${who} est de ${fmtNum(l.value)} ans ${where} : la moitié des chiens vivent plus longtemps (${l.source}).`
}

// "plus de 2 heures par jour" -> "plus de 2 heures d’exercice par jour"
export function exerciseAmount(race) {
  if (!race.exercise) return null
  return `${race.exercise.label.replace(' par jour', '')} d’exercice par jour`
}

// "a besoin de plus de 2 heures d’exercice par jour" / "se contente de 1 heure d’exercice par jour au maximum"
export function exerciseNeed(race) {
  if (!race.exercise) return null
  const label = race.exercise.label
  if (label.startsWith('jusqu’à')) {
    const amount = label.replace('jusqu’à ', '').replace(' par jour', '').replace(/^1 heure$/, 'une heure')
    return `se contente ${amount.startsWith('une') ? 'd’' : 'de '}${amount} d’exercice par jour au maximum`
  }
  return `a besoin de ${exerciseAmount(race)}`
}

export function exerciseSentence(race) {
  if (!race.exercise) return null
  if (race.exercise.label.startsWith('jusqu’à')) {
    return `Le Royal Kennel Club range le ${race.lower} parmi les races qui ont besoin de ${exerciseAmount(race)}.`
  }
  return `Le Royal Kennel Club recommande ${exerciseAmount(race)} pour le ${race.lower}.`
}

/** Réponse directe sous le H1 : 2 phrases */
export function directAnswer(race) {
  const first = weightSentence(race)
  const l = race.lifespan
  const ex = exerciseNeed(race)
  let second = null
  if (l && l.measure === 'categorie') {
    second = `Il vit en général ${l.label}${ex ? ` et ${ex}` : ''}, selon le Royal Kennel Club.`
  } else if (l) {
    const what = l.measure === 'naissance' ? 'Son espérance de vie à la naissance est de' : 'Son âge médian au décès est de'
    const variety = l.variety ? ` pour le ${l.variety}` : ''
    second = `${what} ${fmtNum(l.value)} ans${variety}${ex ? `, et il ${ex}` : ''}.`
  }
  return second ? `${first} ${second}` : first
}

/**
 * Ration type d'entretien, calculée avec lib/ration.js (même formule que le calculateur et l'app) :
 * chien adulte stérilisé, à son poids de référence, sans friandises, croquettes à 360 kcal/100 g.
 */
export function rationTable(race) {
  const sexes = [
    { key: 'female', label: 'Femelle', weight: referenceWeight(race, 'female') },
    { key: 'male', label: 'Mâle', weight: referenceWeight(race, 'male') },
  ]
  const rows = Object.entries(ACTIVITY_LEVELS).map(([key, level]) => ({
    key,
    label: level.label,
    hint: level.hint,
    recommended: race.exercise?.level === key,
    cells: sexes.map((s) => {
      const r = computeRation({ goal: 'maintenir', weight: s.weight, neutered: true, activity: key, kcalPer100g: DEFAULT_KCAL_PER_100G, treats: false, meals: 2 })
      return { grams: r.grams, kcal: r.kcal }
    }),
  }))
  // Même calcul pour un chien non stérilisé, au niveau d'activité recommandé
  const level = race.exercise?.level || 'normale'
  const intact = sexes.map((s) => {
    const r = computeRation({ goal: 'maintenir', weight: s.weight, neutered: false, activity: level, kcalPer100g: DEFAULT_KCAL_PER_100G, treats: false, meals: 2 })
    return { grams: r.grams, kcal: r.kcal }
  })
  return { sexes, rows, intact, level, kcalPer100g: DEFAULT_KCAL_PER_100G }
}

export function rationSentence(race) {
  const t = rationTable(race)
  const normal = t.rows.find((r) => r.key === 'normale')
  const [f, m] = normal.cells
  let text = `Pour un ${race.lower} adulte stérilisé qui fait 30 minutes à 1 heure de promenade par jour, nourri avec des croquettes à 360 kcal pour 100 g : environ ${f.grams} g par jour pour une femelle de ${fmtNum(t.sexes[0].weight)} kg et ${m.grams} g pour un mâle de ${fmtNum(t.sexes[1].weight)} kg, sans friandises.`
  if (t.level === 'elevee') {
    const high = t.rows.find((r) => r.key === 'elevee').cells
    text += ` S’il fait vraiment plus d’1 heure d’exercice par jour, compte plutôt ${high[0].grams} g et ${high[1].grams} g.`
  }
  return text
}

/** Lien vers le calculateur, pré-rempli avec la race quand le calculateur la connaît */
export function calculatorHref(race) {
  return race.calcBreed
    ? `/calculateur-ration-chien?race=${encodeURIComponent(race.calcBreed)}`
    : '/calculateur-ration-chien'
}

/** 3 races proches : même fonction d'abord, puis gabarit le plus proche */
export function relatedRaces(race, count = 3) {
  const avg = (r) => (referenceWeight(r, 'male') + referenceWeight(r, 'female')) / 2
  const shared = (r) => r.groups.filter((g) => race.groups.includes(g)).length
  return RACES.filter((r) => r.slug !== race.slug)
    .sort((a, b) => shared(b) - shared(a) || Math.abs(avg(a) - avg(race)) - Math.abs(avg(b) - avg(race)))
    .slice(0, count)
}

/** Questions fréquentes de la fiche (texte brut : sert aussi au balisage FAQPage) */
export function raceFaq(race) {
  const items = []
  const h = race.height
  const heightText = h && (h.male || h.female)
    ? ` Sa taille au garrot est de ${[
      h.male && `${fmtRange(h.male, 'cm').replace('environ ', '')} pour le mâle`,
      h.female && `${fmtRange(h.female, 'cm').replace('environ ', '')} pour la femelle`,
    ].filter(Boolean).join(' et ')} (${h.source}).`
    : ''
  items.push({ question: `Combien pèse un ${race.lower} adulte ?`, answer: `${weightSentence(race)}${heightText}` })
  const life = lifespanSentence(race)
  if (life) items.push({ question: `Quelle est l’espérance de vie d’un ${race.lower} ?`, answer: life })
  const ex = exerciseSentence(race)
  if (ex) items.push({ question: `De combien d’exercice a besoin un ${race.lower} ?`, answer: `${ex} Répartis ce temps en plusieurs sorties et adapte-le à l’âge et à la santé de ton chien.` })
  if (race.diseases.length) {
    const names = race.diseases.map((d) => d.name.charAt(0).toLowerCase() + d.name.slice(1))
    items.push({
      question: `Quelles sont les maladies fréquentes du ${race.lower} ?`,
      answer: `Les études et organismes cités sur cette page relèvent chez le ${race.lower} : ${names.join(', ')}. Ton vétérinaire peut te dire lesquelles surveiller selon l’âge de ton chien.`,
    })
  }
  items.push({ question: `Combien de croquettes donner à un ${race.lower} ?`, answer: `${rationSentence(race)} Ajuste selon l’énergie de tes croquettes et l’évolution de son poids.` })
  return items
}

/** Liste dédoublonnée des sources de la fiche, dans l'ordre de la page */
export function raceSources(race) {
  const list = []
  const add = (label, url) => {
    if (url && !list.some((s) => s.url === url)) list.push({ label, url })
  }
  add(`Standard FCI n° ${race.fci.number}`, race.fci.url)
  add(race.weight.source.charAt(0).toUpperCase() + race.weight.source.slice(1), race.weight.url)
  if (race.height) add(race.height.source, race.height.url)
  if (race.lifespan) {
    add(race.lifespan.source, race.lifespan.url)
    race.lifespan.others.forEach((o) => add(o.source, o.url))
  }
  if (race.exercise) add('Royal Kennel Club, fiche de race', race.exercise.url)
  race.diseases.forEach((d) => add(d.source, d.url))
  return list
}
