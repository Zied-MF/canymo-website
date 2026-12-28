import { ALIMENTS } from '@/data/aliments'
import { createLinker } from '@/lib/autoLinks'

// Formes sous lesquelles chaque aliment apparaît dans les articles (singulier, pluriel).
// « pomme » ne reconnaît pas « pomme de terre », qui a sa propre fiche ; « cacahuète » ne reconnaît pas « beurre de cacahuète ».
// « mais » sans tréma n'est jamais reconnu (conjonction).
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
  // Lot 2
  courge: ['courges?(?! ?(?:à|a) moelle)'],
  cacahuete: ['(?<!beurres? de )cacahuètes?', '(?<!beurres? d’)arachides?'],
  'chou-fleur': ['choux?[- ]fleurs?'],
  courgette: ['courgettes?'],
  'patate-douce': ['patates? douces?'],
  radis: ['radis'],
  ail: ['ail', 'ails'],
  amande: ['amandes?'],
  cerise: ['cerises?'],
  crevette: ['crevettes?'],
  mais: ['maïs'],
  // œufs de parasites (vermifuge) exclus
  oeuf: ['(?:œufs?|oeufs?)(?! (?:par gramme|de (?:vers|parasites?|puces|ténias?)))'],
  'petit-pois': ['petits? pois'],
  pistache: ['pistaches?'],
  poivron: ['poivrons?'],
  riz: ['riz'],
  epinards: ['épinards?'],
  'beurre-de-cacahuete': ['beurres? de cacahuètes?', 'beurres? d’arachide'],
  champignon: ['champignons?'],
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
