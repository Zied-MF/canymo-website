// Calcul de ration journalière d'un chien adulte.
//
// Méthode vétérinaire standard :
//   RER (besoin énergétique au repos) = 70 × poids^0,75 (kcal/jour)
//   Besoin d'entretien = RER × facteur selon stérilisation et activité
//   Perte de poids     = 1,0 × RER calculé sur le POIDS IDÉAL
//   Prise de poids     = besoin d'entretien calculé sur le POIDS IDÉAL
// Grammes de croquettes = kcal / (densité énergétique en kcal pour 100 g) × 100
//
// Ce fichier est la référence unique de la formule : la même logique doit être
// utilisée par l'app (app.canymo.com) pour que les deux donnent le même chiffre.

export const ACTIVITY_LEVELS = {
  faible: { label: 'Faible', hint: 'Moins de 30 min de marche par jour', neutered: 1.4, intact: 1.6 },
  normale: { label: 'Normale', hint: '30 min à 1 h de promenade par jour', neutered: 1.6, intact: 1.8 },
  elevee: { label: 'Élevée', hint: 'Plus d’1 h par jour, course, canicross, agility', neutered: 2.0, intact: 2.0 },
}

export const GOALS = {
  perdre: 'Faire maigrir mon chien',
  maintenir: 'Maintenir son poids',
  prendre: 'L’aider à prendre du poids',
}

// Fourchettes de poids idéal par race (kg) — mêmes valeurs que l'app.
export const BREEDS = {
  'Beagle': [9, 11],
  'Berger Allemand': [22, 40],
  'Border Collie': [14, 20],
  'Bouledogue Français': [8, 14],
  'Boxer': [25, 32],
  'Caniche': [3, 30],
  'Cavalier King Charles': [5.5, 8],
  'Chihuahua': [1.5, 3],
  'Cocker Spaniel': [12, 16],
  'Golden Retriever': [25, 34],
  'Husky Sibérien': [16, 27],
  'Jack Russell': [5, 8],
  'Labrador Retriever': [25, 36],
  'Rottweiler': [35, 60],
  'Shih Tzu': [4, 7.5],
  'Yorkshire Terrier': [2, 3.5],
}

export const DEFAULT_KCAL_PER_100G = 360
export const TREATS_SHARE = 0.1 // les friandises ne doivent pas dépasser 10 % des calories

export function rer(weightKg) {
  return 70 * Math.pow(weightKg, 0.75)
}

function roundTo(value, step) {
  return Math.round(value / step) * step
}

/**
 * @param {object} input
 * @param {number} input.weight       poids actuel (kg)
 * @param {number} input.idealWeight  poids idéal (kg) — pour maintenir, égal au poids actuel
 * @param {'perdre'|'maintenir'|'prendre'} input.goal
 * @param {boolean} input.neutered
 * @param {'faible'|'normale'|'elevee'} input.activity
 * @param {number} [input.kcalPer100g]  densité énergétique des croquettes (sur le sac)
 * @param {boolean} [input.treats]      donne des friandises chaque jour
 * @param {number} [input.meals]        nombre de repas par jour
 */
export function computeRation(input) {
  const weight = Number(input.weight)
  const idealWeight = Number(input.idealWeight || input.weight)
  const kcalPer100g = Number(input.kcalPer100g) || DEFAULT_KCAL_PER_100G
  const meals = Number(input.meals) || 2
  const level = ACTIVITY_LEVELS[input.activity] || ACTIVITY_LEVELS.normale
  const factor = input.neutered ? level.neutered : level.intact

  const errors = []
  if (!(weight >= 1 && weight <= 100)) errors.push('Indique un poids actuel entre 1 et 100 kg.')
  if (input.goal !== 'maintenir' && !(idealWeight >= 1 && idealWeight <= 100)) errors.push('Indique un poids idéal entre 1 et 100 kg.')
  if (!(kcalPer100g >= 250 && kcalPer100g <= 600)) errors.push('La valeur énergétique des croquettes est en général comprise entre 250 et 600 kcal pour 100 g.')
  if (input.goal === 'perdre' && idealWeight >= weight) errors.push('Pour une perte de poids, le poids idéal doit être inférieur au poids actuel.')
  if (input.goal === 'prendre' && idealWeight <= weight) errors.push('Pour une prise de poids, le poids idéal doit être supérieur au poids actuel.')
  if (errors.length) return { errors }

  let kcal
  let usedFactor
  if (input.goal === 'perdre') {
    usedFactor = 1.0
    kcal = rer(idealWeight)
  } else if (input.goal === 'prendre') {
    usedFactor = factor
    kcal = rer(idealWeight) * factor
  } else {
    usedFactor = factor
    kcal = rer(weight) * factor
  }

  const treatsKcal = input.treats ? kcal * TREATS_SHARE : 0
  const kibbleKcal = kcal - treatsKcal
  const grams = (kibbleKcal / kcalPer100g) * 100

  const result = {
    errors: [],
    goal: input.goal,
    factor: usedFactor,
    rer: Math.round(rer(input.goal === 'maintenir' ? weight : idealWeight)),
    kcal: roundTo(kcal, 10),
    treatsKcal: roundTo(treatsKcal, 5),
    grams: roundTo(grams, 5),
    gramsPerMeal: roundTo(grams / meals, 5),
    meals,
    kcalPer100g,
  }

  if (input.goal === 'perdre') {
    // Rythme sûr : 1 à 2 % du poids par semaine
    const toLose = weight - idealWeight
    result.weeksMin = Math.max(1, Math.ceil(toLose / (weight * 0.02)))
    result.weeksMax = Math.max(1, Math.ceil(toLose / (weight * 0.01)))
    result.weeklyLossMin = Math.round(weight * 0.01 * 1000) / 1000
    result.weeklyLossMax = Math.round(weight * 0.02 * 1000) / 1000
    result.overweightPct = Math.round((weight / idealWeight - 1) * 100)
  }

  return result
}
