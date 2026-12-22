// Outils Canymo : données sourcées et calculs des outils /outils/…
// Chaque chiffre vient d'une source citée dans SOURCES (voir README, section « Outils »).

export const OUTILS_PATH = '/outils'
export const OUTILS_UPDATED = '2026-12-22'

export const OUTILS = [
  {
    slug: 'age-chien-age-humain',
    href: '/outils/age-chien-age-humain',
    name: 'Âge du chien en âge humain',
    tag: 'Âge',
    facts: 'Convertis l’âge de ton chien avec la formule épigénétique de 2020 et le repère de l’AVMA, et découvre son étape de vie.',
  },
  {
    slug: 'poids-adulte-chiot',
    href: '/outils/poids-adulte-chiot',
    name: 'Poids adulte du chiot',
    tag: 'Croissance',
    facts: 'Estime le poids adulte de ton chiot à partir de son âge et de son poids, avec les courbes de croissance publiées pour 12 races.',
  },
  {
    slug: 'calculateur-ration-chien',
    href: '/calculateur-ration-chien',
    name: 'Calculateur de ration',
    tag: 'Nutrition',
    facts: 'Calcule la ration de croquettes de ton chien adulte selon son poids, son objectif, sa stérilisation et son activité.',
  },
]

export const SOURCES = {
  wang: {
    label: 'Wang T. et al. (2020), « Quantitative translation of dog-to-human aging by conserved remodeling of the DNA methylome », Cell Systems 11(2):176-185 (DOI 10.1016/j.cels.2020.06.006)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7484147',
  },
  ucdavis: {
    label: 'UC Davis School of Veterinary Medicine – Calculating your dog’s age (13/07/2020)',
    url: 'https://healthtopics.vetmed.ucdavis.edu/health-topics/canine/calculating-your-dogs-age',
  },
  nhgri: {
    label: 'NHGRI (National Institutes of Health) – NHGRI researchers reframe dog-to-human aging comparisons (09/07/2020)',
    url: 'https://www.genome.gov/news/news-release/nhgri-researchers-reframe-dog-to-human-aging-comparisons',
  },
  avmaChart: {
    label: 'AVMA (American Veterinary Medical Association) – Pets age faster than people (tableau pour un chien de taille moyenne, 21 à 50 livres)',
    url: 'https://ebusiness.avma.org/files/productdownloads/PetsAgeFaster.pdf',
  },
  avmaSenior: {
    label: 'AVMA – Senior pets',
    url: 'https://www.avma.org/resources-tools/pet-owners/petcare/senior-pets',
  },
  aaha: {
    label: 'AAHA – 2019 Canine Life Stage Guidelines, Table 1 : Proposed Canine Life Stage Definitions (J Am Anim Hosp Assoc 2019;55:267-290)',
    url: 'https://www.aaha.org/resources/life-stage-canine-2019/canine-life-stage-definitions/',
  },
  hawthorne: {
    label: 'Hawthorne A.J. et al. (2004), « Body-weight changes during growth in puppies of different breeds », Journal of Nutrition 134(8):2027S-2030S (DOI 10.1093/jn/134.8.2027S)',
    url: 'https://www.sciencedirect.com/science/article/pii/S0022316623029917',
  },
  merck: {
    label: 'Merck Veterinary Manual – Feeding Practices in Small Animals (S. L. Sanderson, revu en novembre 2023)',
    url: 'https://www.merckvetmanual.com/management-and-nutrition/nutrition-small-animals/feeding-practices-in-small-animals',
  },
  salt: {
    label: 'Salt C. et al. (2017), « Growth standard charts for monitoring bodyweight in dogs of different sizes », PLoS ONE 12(9):e0182064',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5584974',
  },
}

export function fmtNum(n, digits = 1) {
  return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: digits })
}

/* ------------------------------------------------------------------ */
/* Âge du chien en âge humain                                          */
/* ------------------------------------------------------------------ */

// Âge minimum accepté : 2 mois, le plus jeune repère de l'étude (8 semaines ≈ 9 mois humains).
// En dessous, la formule logarithmique donne des valeurs nulles ou négatives.
export const AGE_MIN_YEARS = 2 / 12
export const AGE_MAX_YEARS = 20
// Âge le plus élevé des chiens de l'étude Wang 2020
export const AGE_STUDY_MAX = 16

/** Formule de Wang et al. (2020) : âge humain = 16 × ln(âge du chien en années) + 31 */
export function epigeneticHumanAge(dogYears) {
  return 16 * Math.log(dogYears) + 31
}

// Tableau AVMA, chien de taille moyenne (21 à 50 livres, soit environ 9 à 23 kg), de 1 à 16 ans
export const AVMA_MEDIUM = {
  1: 15, 2: 24, 3: 28, 4: 32, 5: 36, 6: 42, 7: 47, 8: 51,
  9: 56, 10: 60, 11: 65, 12: 69, 13: 74, 14: 78, 15: 83, 16: 87,
}

/** Repère AVMA (chien moyen), interpolé entre deux années pleines ; null hors de 1 à 16 ans */
export function avmaMediumHumanAge(dogYears) {
  if (dogYears < 1 || dogYears > 16) return null
  const lo = Math.floor(dogYears)
  const hi = Math.min(16, lo + 1)
  const t = dogYears - lo
  return AVMA_MEDIUM[lo] + (AVMA_MEDIUM[hi] - AVMA_MEDIUM[lo]) * t
}

// Catégories de taille de l'AVMA (en livres sur la source, converties en kg)
// et âge à partir duquel un chien est considéré comme senior
export const SIZES = {
  petit: { label: 'Petit', range: 'moins de 9 kg', lbs: 'moins de 20 livres', senior: [8, 11] },
  moyen: { label: 'Moyen', range: '9 à 23 kg', lbs: '20 à 50 livres', senior: [8, 10] },
  grand: { label: 'Grand', range: '23 à 41 kg', lbs: '50 à 90 livres', senior: [8, 9] },
  geant: { label: 'Géant', range: 'plus de 41 kg', lbs: 'plus de 90 livres', senior: [6, 7] },
}

/**
 * Étape de vie selon l'AAHA (2019), avec l'âge senior de l'AVMA selon la taille.
 * L'AAHA place la fin de la croissance rapide vers 6 à 9 mois et la maturité complète vers 3 à 4 ans ;
 * l'âge senior correspond au dernier quart de l'espérance de vie, que l'AVMA situe selon la taille.
 */
export function lifeStage(dogYears, size) {
  const [s0, s1] = SIZES[size].senior
  if (dogYears < 0.5) return { key: 'chiot', label: 'Chiot', text: 'en pleine croissance rapide, qui s’arrête vers 6 à 9 mois selon la race et la taille (AAHA).' }
  if (dogYears < 0.75) return { key: 'chiot', label: 'Chiot en fin de croissance rapide', text: 'la croissance rapide s’arrête vers 6 à 9 mois selon la race et la taille (AAHA).' }
  if (dogYears < 3) return { key: 'jeune', label: 'Jeune adulte', text: 'sa croissance rapide est finie, sa maturité physique et sociale s’achève en général vers 3 à 4 ans (AAHA).' }
  if (dogYears < s0) return { key: 'adulte', label: 'Adulte', text: `adulte mûr ; il entrera dans l’âge senior vers ${s0} à ${s1} ans, d’après l’AVMA pour un chien de sa taille.` }
  if (dogYears < s1) return { key: 'transition', label: 'Entre adulte et senior', text: `l’AVMA situe l’entrée dans l’âge senior entre ${s0} et ${s1} ans pour un chien de sa taille : c’est le moment de passer aux bilans plus fréquents.` }
  return { key: 'senior', label: 'Senior', text: `l’AVMA considère un chien de sa taille comme senior à partir de ${s0} à ${s1} ans, soit le dernier quart de son espérance de vie estimée.` }
}

/** Lignes du tableau de conversion de la page */
export function ageTable() {
  const rows = [
    { label: '2 mois', years: 2 / 12 },
    { label: '6 mois', years: 0.5 },
  ]
  for (let y = 1; y <= 16; y++) rows.push({ label: y === 1 ? '1 an' : `${y} ans`, years: y })
  return rows.map((r) => ({
    ...r,
    epigenetic: Math.round(epigeneticHumanAge(r.years)),
    avma: AVMA_MEDIUM[r.years] ?? null,
  }))
}

/* ------------------------------------------------------------------ */
/* Poids adulte du chiot                                               */
/* ------------------------------------------------------------------ */

export const WEEKS_PER_MONTH = 52.1775 / 12

// Hawthorne et al. (2004), tableau 1 : courbe logistique ajustée pour chaque race.
// adult = poids adulte moyen (kg), rate = 1/b (% par semaine), x0 = âge à 50 % du poids adulte (semaines),
// t99 = âge à 99 % du poids adulte (semaines), n = nombre de chiots suivis.
// Le slug renvoie vers la fiche race de Canymo quand elle existe.
export const GROWTH_BREEDS = [
  { key: 'papillon', name: 'Papillon', size: 'Très petite race', n: 3, adult: 2.2, rate: 15.0, x0: 11.1, t99: 41.7 },
  { key: 'cairn-terrier', name: 'Cairn terrier', size: 'Petite race', n: 18, adult: 6.3, rate: 16.9, x0: 15.5, t99: 42.9 },
  { key: 'schnauzer-nain', name: 'Schnauzer nain', size: 'Petite race', n: 20, adult: 7.0, rate: 16.9, x0: 14.1, t99: 41.3 },
  { key: 'cocker', name: 'Cocker spaniel', size: 'Race moyenne', n: 28, adult: 10.2, rate: 15.3, x0: 16.6, t99: 46.6 },
  { key: 'springer', name: 'Springer anglais', size: 'Race moyenne', n: 14, adult: 14.8, rate: 18.3, x0: 14.3, t99: 39.4 },
  { key: 'beagle', name: 'Beagle', size: 'Race moyenne', n: 12, adult: 17.4, rate: 17.0, x0: 14.8, t99: 41.9, raceSlug: 'beagle' },
  { key: 'labrador', name: 'Labrador', size: 'Grande race', n: 37, adult: 28.1, rate: 13.7, x0: 18.6, t99: 52.1, raceSlug: 'labrador' },
  { key: 'terre-neuve', name: 'Terre-neuve', size: 'Race géante', n: 15, adult: 43.3, rate: 16.7, x0: 18.5, t99: 46.1 },
  { key: 'dogue-allemand', name: 'Dogue allemand', size: 'Race géante', n: 11, adult: 51.1, rate: 13.5, x0: 18.1, t99: 52.1, raceSlug: 'dogue-allemand' },
  { key: 'levrier-irlandais', name: 'Lévrier irlandais', size: 'Race géante', n: 7, adult: 52.4, rate: 15.3, x0: 19.1, t99: 49.1 },
  { key: 'saint-bernard', name: 'Saint-bernard', size: 'Race géante', n: 4, adult: 65.2, rate: 13.2, x0: 21.9, t99: 56.7 },
  { key: 'mastiff', name: 'Mastiff', size: 'Race géante', n: 4, adult: 66.9, rate: 10.9, x0: 22.9, t99: 65.2 },
]

export const GROWTH_SIZES = ['Très petite race', 'Petite race', 'Race moyenne', 'Grande race', 'Race géante']

// Âges acceptés par le calculateur : de 8 semaines (âge d'entrée des chiots dans l'étude) à 18 mois
export const PUPPY_MIN_WEEKS = 8
export const PUPPY_MAX_WEEKS = 78

export function getGrowthBreed(key) {
  return GROWTH_BREEDS.find((b) => b.key === key) || null
}

/** Part du poids adulte atteinte à l'âge t (semaines) : 1 / (1 + exp(−(t − x0) × r)), avec r = (1/b) / 100 */
export function adultShare(breed, weeks) {
  const r = breed.rate / 100
  return 1 / (1 + Math.exp(-(weeks - breed.x0) * r))
}

/** Poids modélisé (kg) à l'âge t pour le poids adulte donné (par défaut, celui de l'étude) */
export function modelWeight(breed, weeks, adult = breed.adult) {
  return adult * adultShare(breed, weeks)
}

/**
 * Estimation du poids adulte d'un chiot : poids actuel ÷ part du poids adulte atteinte à son âge.
 * Renvoie aussi l'effet d'une erreur de pesée de 100 g sur l'estimation.
 */
export function estimateAdultWeight(breed, weeks, weight) {
  const share = adultShare(breed, weeks)
  return {
    share,
    adult: weight / share,
    errorPer100g: 0.1 / share,
    reached: weeks >= breed.t99,
  }
}

export const PROJECTION_MONTHS = [2, 3, 4, 5, 6, 8, 10, 12, 15]

/** Tableau du poids moyen modélisé par âge, pour chaque race de l'étude */
export function growthTable(months = [2, 3, 4, 6, 9, 12]) {
  return GROWTH_BREEDS.map((b) => ({
    breed: b,
    weights: months.map((m) => modelWeight(b, m * WEEKS_PER_MONTH)),
  }))
}

export function weeksToMonths(weeks) {
  return weeks / WEEKS_PER_MONTH
}
