import { articles } from '@/data/articles/index'
import { getArticleImage } from '@/data/articleImages'
import { hubPath } from '@/data/categories'
import { getActiveHubs, getHubArticles } from '@/lib/blogHubs'
import { RACES, RACES_UPDATED } from '@/data/races'
import { racePath } from '@/lib/races'
import { getRaceImages } from '@/data/raceImages'
import { ALIMENTS } from '@/data/aliments'
import { ALIMENTS_LAST_UPDATED, alimentPath, alimentUpdated } from '@/lib/aliments'
import { OUTILS, OUTILS_PATH, OUTILS_UPDATED } from '@/lib/outils'
import { CROQUETTES, CROQUETTES_UPDATED } from '@/data/croquettes'
import { COMPARATEUR_PATH, METHODOLOGIE_PATH, activeSelections, productPath, selectionPath } from '@/lib/croquettes'
import { HARNAIS, HARNAIS_UPDATED } from '@/data/harnais'
import { HARNAIS_PATH, harnaisPath } from '@/lib/harnais'

const baseUrl = 'https://www.canymo.com'

// Real last-modified dates (update when a page's content actually changes).
const STATIC_LAST_MODIFIED = {
  '/': '2026-12-05',
  '/comment-ca-marche': '2026-12-05',
  '/calculateur-ration-chien': '2026-12-07',
  '/blog': '2026-12-20',
  '/faq': '2026-12-05',
  '/contact': '2026-12-05',
}

const months = {
  janvier: '01', février: '02', mars: '03', avril: '04',
  mai: '05', juin: '06', juillet: '07', août: '08',
  septembre: '09', octobre: '10', novembre: '11', décembre: '12',
}

function parseArticleDate(frenchDate) {
  const parts = frenchDate.toLowerCase().split(' ')
  if (parts.length === 3) {
    const d = new Date(`${parts[2]}-${months[parts[1]] || '01'}-${parts[0].padStart(2, '0')}`)
    if (!isNaN(d.getTime())) return d
  }
  return null
}

export default function sitemap() {
  const staticPages = [
    { path: '/', changeFrequency: 'weekly', priority: 1 },
    { path: '/comment-ca-marche', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/calculateur-ration-chien', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/blog', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/faq', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.3 },
  ].map(({ path, ...rest }) => ({
    url: path === '/' ? baseUrl : `${baseUrl}${path}`,
    lastModified: new Date(STATIC_LAST_MODIFIED[path]),
    ...rest,
  }))

  const blogPages = articles.map((article) => {
    const image = getArticleImage(article.slug)
    const lastModified = article.updated
      ? new Date(article.updated)
      : parseArticleDate(article.date)
    return {
      url: `${baseUrl}/blog/${article.slug}`,
      ...(lastModified && { lastModified }),
      changeFrequency: 'monthly',
      priority: 0.6,
      ...(image && { images: [`${baseUrl}${image.src}`] }),
    }
  })

  // Hubs de catégorie : dernière modification = article le plus récent de la catégorie
  const hubPages = getActiveHubs().map((hub) => {
    const { lastModified } = getHubArticles(hub)
    return {
      url: `${baseUrl}${hubPath(hub)}`,
      ...(lastModified && { lastModified: new Date(lastModified) }),
      changeFrequency: 'weekly',
      priority: 0.8,
    }
  })

  // Hub /races et fiches races
  const racePages = [
    { url: `${baseUrl}/races`, lastModified: new Date(RACES_UPDATED), changeFrequency: 'weekly', priority: 0.8 },
    ...RACES.map((race) => {
      const photos = getRaceImages(race.slug)
      return {
        url: `${baseUrl}${racePath(race)}`,
        lastModified: new Date(RACES_UPDATED),
        changeFrequency: 'monthly',
        priority: 0.7,
        ...(photos && {
          images: [photos.adulte, photos.chiot].filter(Boolean).map((img) => `${baseUrl}${img.src}`),
        }),
      }
    }),
  ]

  // Hub /aliments et fiches aliments
  const alimentPages = [
    { url: `${baseUrl}/aliments`, lastModified: new Date(ALIMENTS_LAST_UPDATED), changeFrequency: 'weekly', priority: 0.8 },
    ...ALIMENTS.map((a) => ({
      url: `${baseUrl}${alimentPath(a)}`,
      lastModified: new Date(alimentUpdated(a)),
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ]

  // Hub /outils et outils (le calculateur de ration est déjà dans les pages statiques)
  const outilPages = [
    { url: `${baseUrl}${OUTILS_PATH}`, lastModified: new Date(OUTILS_UPDATED), changeFrequency: 'monthly', priority: 0.8 },
    ...OUTILS.filter((o) => o.href.startsWith(`${OUTILS_PATH}/`)).map((o) => ({
      url: `${baseUrl}${o.href}`,
      lastModified: new Date(OUTILS_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ]

  // Comparateur de croquettes : page catégorie, sélections, fiches recettes, méthodologie
  const comparateurPages = [
    { url: `${baseUrl}${COMPARATEUR_PATH}`, lastModified: new Date(CROQUETTES_UPDATED), changeFrequency: 'weekly', priority: 0.9 },
    ...activeSelections().map((s) => ({
      url: `${baseUrl}${selectionPath(s)}`,
      lastModified: new Date(CROQUETTES_UPDATED),
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
    ...CROQUETTES.map((p) => ({
      url: `${baseUrl}${productPath(p)}`,
      lastModified: new Date(p.checked_at),
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
    { url: `${baseUrl}${METHODOLOGIE_PATH}`, lastModified: new Date(CROQUETTES_UPDATED), changeFrequency: 'yearly', priority: 0.3 },
  ]

  // Comparateur de harnais : page catégorie et fiches modèles
  const harnaisPages = [
    { url: `${baseUrl}${HARNAIS_PATH}`, lastModified: new Date(HARNAIS_UPDATED), changeFrequency: 'weekly', priority: 0.9 },
    ...HARNAIS.map((h) => ({
      url: `${baseUrl}${harnaisPath(h)}`,
      lastModified: new Date(h.checked_at),
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
  ]

  return [...staticPages, ...hubPages, ...racePages, ...alimentPages, ...outilPages, ...comparateurPages, ...harnaisPages, ...blogPages]
}
