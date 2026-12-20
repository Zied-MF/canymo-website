import { RACES } from '@/data/races'
import { articles } from '@/data/articles/index'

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

const LETTER = 'A-Za-zÀ-ÖØ-öø-ÿ'

// Une expression par race : mot entier, insensible à la casse
const RACE_REGEX = RACES
  .filter((race) => RACE_TERMS[race.slug])
  .map((race) => ({
    race,
    regex: new RegExp(`(?<![${LETTER}-])(?:${RACE_TERMS[race.slug].join('|')})(?![${LETTER}-])`, 'i'),
  }))

// Balises dans lesquelles on n'ajoute jamais de lien
const SKIP_TAGS = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'script', 'style', 'code', 'pre', 'button'])

/**
 * Ajoute un lien vers la fiche race à la première mention de chaque race dans le HTML d'un article
 * (une seule fois par race, jamais dans un titre ni dans un lien existant).
 */
export function linkRaceMentions(html) {
  if (!html) return html
  const linked = new Set()
  const skipStack = []
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        const m = /^<\s*(\/)?\s*([a-zA-Z0-9]+)/.exec(part)
        if (m) {
          const tag = m[2].toLowerCase()
          if (SKIP_TAGS.has(tag)) {
            if (m[1]) {
              const i = skipStack.lastIndexOf(tag)
              if (i !== -1) skipStack.splice(i, 1)
            } else if (!part.endsWith('/>')) {
              skipStack.push(tag)
            }
          }
        }
        return part
      }
      if (skipStack.length || !part.trim()) return part
      return linkTextSegment(part, linked)
    })
    .join('')
}

function linkTextSegment(text, linked) {
  let out = ''
  let rest = text
  for (;;) {
    let best = null
    for (const { race, regex } of RACE_REGEX) {
      if (linked.has(race.slug)) continue
      const m = regex.exec(rest)
      if (m && (!best || m.index < best.index)) best = { race, index: m.index, text: m[0] }
    }
    if (!best) return out + rest
    linked.add(best.race.slug)
    out += `${rest.slice(0, best.index)}<a href="/races/${best.race.slug}">${best.text}</a>`
    rest = rest.slice(best.index + best.text.length)
  }
}

function plainText(html) {
  return (html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ')
}

/**
 * Articles qui parlent d'une race : d'abord ceux dont le titre la nomme,
 * puis ceux qui la citent le plus souvent.
 */
export function getRaceArticles(race, limit = 6) {
  const entry = RACE_REGEX.find((r) => r.race.slug === race.slug)
  if (!entry) return []
  const global = new RegExp(entry.regex.source, 'gi')
  return articles
    .map((a, i) => ({
      a,
      i,
      inTitle: entry.regex.test(a.title),
      count: (plainText(a.contentHtml || a.content).match(global) || []).length,
    }))
    .filter((x) => x.inTitle || x.count > 0)
    .sort((x, y) => Number(y.inTitle) - Number(x.inTitle) || y.count - x.count || x.i - y.i)
    .slice(0, limit)
    .map(({ a }) => a)
}
