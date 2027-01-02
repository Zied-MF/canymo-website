import { articles } from '@/data/articles/index'
import { CATEGORY_HUBS, FEATURED_PER_HUB } from '@/data/categories'

const MONTHS = {
  janvier: '01', février: '02', fevrier: '02', mars: '03', avril: '04',
  mai: '05', juin: '06', juillet: '07', août: '08', aout: '08',
  septembre: '09', octobre: '10', novembre: '11', décembre: '12', decembre: '12',
}

// "12 mars 2025" -> "2025-03-12", "1er janvier 2027" -> "2027-01-01" (null si la date est illisible)
export function frenchDateToISO(frenchDate) {
  if (!frenchDate) return null
  const parts = frenchDate.toLowerCase().trim().split(/\s+/)
  if (parts.length !== 3 || !MONTHS[parts[1]]) return null
  return `${parts[2]}-${MONTHS[parts[1]]}-${parts[0].replace(/er$/, '').padStart(2, '0')}`
}

// "2026-12-05" -> "5 décembre 2026"
export function isoToFrenchDate(iso) {
  const names = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${names[m - 1]} ${y}`
}

// Date de dernière modification d'un article, au format ISO
export function articleLastModified(article) {
  return article.updated || frenchDateToISO(article.date)
}

/**
 * Articles d'un hub :
 * - all : tous les articles de la catégorie, du plus récent au plus ancien
 * - featured : les articles phares (ordre de `hub.featured`, complété par les plus récents)
 * - lastModified : date ISO de la modification la plus récente dans la catégorie
 */
export function getHubArticles(hub) {
  const all = articles.filter((a) => a.category === hub.category)
  const featured = (hub.featured || [])
    .map((slug) => all.find((a) => a.slug === slug))
    .filter(Boolean)
  for (const a of all) {
    if (featured.length >= FEATURED_PER_HUB) break
    if (!featured.includes(a)) featured.push(a)
  }
  const lastModified = all
    .map(articleLastModified)
    .filter(Boolean)
    .sort()
    .pop() || null
  return { all, featured: featured.slice(0, FEATURED_PER_HUB), lastModified }
}

// Hubs qui contiennent au moins un article (les autres ne sont pas publiés)
export function getActiveHubs() {
  return CATEGORY_HUBS.filter((hub) => articles.some((a) => a.category === hub.category))
}
