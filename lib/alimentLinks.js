import { ALIMENTS } from '@/data/aliments'
import { createLinker } from '@/lib/autoLinks'

// Formes sous lesquelles chaque aliment apparaît dans les articles (singulier, pluriel).
// « pomme » ne reconnaît pas « pomme de terre », qui a sa propre fiche.
const ALIMENT_TERMS = {
  banane: ['bananes?'],
  fraise: ['fraises?'],
  melon: ['melons?'],
  chocolat: ['chocolats?'],
  ananas: ['ananas'],
  carotte: ['carottes?'],
  pasteque: ['pastèques?'],
  pomme: ['pommes?(?! de terre)'],
  raisin: ['raisins?(?: secs)?'],
  avocat: ['avocats?'],
  concombre: ['concombres?'],
  'pomme-de-terre': ['pommes? de terre'],
  tomate: ['tomates?'],
  abricot: ['abricots?'],
  clementine: ['clémentines?'],
  framboise: ['framboises?'],
  kiwi: ['kiwis?'],
  mangue: ['mangues?'],
  myrtille: ['myrtilles?'],
  brocoli: ['brocolis?'],
}

const alimentLinker = createLinker(
  ALIMENTS.filter((a) => ALIMENT_TERMS[a.slug]).map((a) => ({
    slug: a.slug,
    href: `/aliments/${a.slug}`,
    terms: ALIMENT_TERMS[a.slug],
  })),
)

/** Lien vers la fiche aliment à la première mention de chaque aliment dans un article */
export function linkAlimentMentions(html) {
  return alimentLinker.linkMentions(html)
}

/** Articles qui parlent d'un aliment (6 au plus) */
export function getAlimentArticles(aliment, limit = 6) {
  return alimentLinker.getArticles(aliment.slug, limit)
}
