import { articles } from '@/data/articles/index'

// Liens automatiques des articles vers les fiches (races, aliments…).
// Chaque cible : { slug, href, terms } où terms liste les formes reconnues (expressions régulières).

const LETTER = 'A-Za-zÀ-ÖØ-öø-ÿ'

// Balises dans lesquelles on n'ajoute jamais de lien
const SKIP_TAGS = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'script', 'style', 'code', 'pre', 'button'])

function plainText(html) {
  return (html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ')
}

export function createLinker(targets) {
  // Une expression par cible : mot entier, insensible à la casse
  const entries = targets.map((t) => ({
    ...t,
    regex: new RegExp(`(?<![${LETTER}-])(?:${t.terms.join('|')})(?![${LETTER}-])`, 'i'),
  }))

  function linkTextSegment(text, linked) {
    let out = ''
    let rest = text
    for (;;) {
      let best = null
      for (const e of entries) {
        if (linked.has(e.slug)) continue
        const m = e.regex.exec(rest)
        if (m && (!best || m.index < best.index)) best = { e, index: m.index, text: m[0] }
      }
      if (!best) return out + rest
      linked.add(best.e.slug)
      out += `${rest.slice(0, best.index)}<a href="${best.e.href}">${best.text}</a>`
      rest = rest.slice(best.index + best.text.length)
    }
  }

  /**
   * Ajoute un lien vers la fiche à la première mention de chaque cible dans le HTML d'un article
   * (une seule fois par cible, jamais dans un titre ni dans un lien existant).
   */
  function linkMentions(html) {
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

  /** Articles qui citent une cible : d'abord ceux dont le titre la nomme, puis ceux qui la citent le plus. */
  function getArticles(slug, limit = 6) {
    const entry = entries.find((e) => e.slug === slug)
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

  return { linkMentions, getArticles }
}
