import { RACES } from '@/data/races'
import { createLinker } from '@/lib/autoLinks'

// Formes sous lesquelles chaque race apparaît dans les articles (singulier, pluriel, nom long).
// Les noms trop ambigus seuls (« berger », « cavalier ») ne sont pas repris.
const RACE_TERMS = {
  'berger-australien': ['bergers? australiens?'],
  'golden-retriever': ['goldens? retrievers?', 'goldens?'],
  'berger-allemand': ['bergers? allemands?'],
  'border-collie': ['borders?[- ]collies?'],
  teckel: ['teckels?'],
  'berger-belge-malinois': ['bergers? belges? malinois', 'malinois'],
  'cane-corso': ['cane[- ]corsos?'],
  'cavalier-king-charles': ['cavaliers? king charles(?: spaniels?)?'],
  'bouvier-bernois': ['bouviers? bernois'],
  'dogue-allemand': ['dogues? allemands?'],
  beagle: ['beagles?'],
  labrador: ['labradors?(?: retrievers?)?'],
  beauceron: ['beaucerons?'],
  dobermann: ['dobermann?s?'],
  'shiba-inu': ['shibas?(?: inus?)?'],
  rottweiler: ['rottweilers?'],
  chihuahua: ['chihuahuas?'],
  samoyede: ['samoyèdes?'],
}

const raceLinker = createLinker(
  RACES.filter((race) => RACE_TERMS[race.slug]).map((race) => ({
    slug: race.slug,
    href: `/races/${race.slug}`,
    terms: RACE_TERMS[race.slug],
  })),
)

/** Lien vers la fiche race à la première mention de chaque race dans un article */
export function linkRaceMentions(html) {
  return raceLinker.linkMentions(html)
}

/** Articles qui parlent d'une race (6 au plus) */
export function getRaceArticles(race, limit = 6) {
  return raceLinker.getArticles(race.slug, limit)
}
