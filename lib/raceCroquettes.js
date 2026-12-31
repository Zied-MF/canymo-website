import { getSelectionBySlug, selectionPath, selectionProducts } from '@/lib/croquettes'

// Lien d'une fiche race vers la sélection de croquettes de sa taille (chantier 10).
// Bandes reprises du filtre Taille du comparateur (lib/croquettes.js) : petite jusqu'à 10 kg,
// grande à partir de 26 kg. La taille moyenne (11 à 25 kg) n'a pas encore de sélection : aucun lien.
export const SIZE_SELECTION_BANDS = [
  { slug: 'petit-chien', anchor: 'croquettes pour petit chien', range: 'jusqu’à 10 kg environ', test: (kg) => kg <= 10 },
  { slug: 'grand-chien', anchor: 'croquettes pour grand chien', range: '26 kg et plus', test: (kg) => kg >= 26 },
]

// Poids de référence d'un sexe : milieu de la fourchette ; poids minimal du standard
// ([a, null]) ou poids médian observé ([a, a]) tels quels.
function refWeight(range) {
  const [a, b] = range
  return b === null || b === undefined ? a : (a + b) / 2
}

/**
 * Sélection de croquettes qui correspond au poids adulte de la fiche, ou null.
 * Le mâle et la femelle doivent tomber tous les deux dans la bande : une race à cheval
 * sur deux tailles (femelle moyenne, mâle grand) n'a pas de lien.
 */
export function raceCroquettesSelection(race) {
  const kgs = [race.weight.male, race.weight.female].map(refWeight)
  const band = SIZE_SELECTION_BANDS.find((b) => kgs.every(b.test))
  if (!band) return null
  const s = getSelectionBySlug(band.slug)
  if (!s) return null
  return {
    href: selectionPath(s),
    anchor: band.anchor,
    range: band.range,
    count: selectionProducts(s).length,
  }
}
