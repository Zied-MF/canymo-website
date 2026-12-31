import { HARNAIS } from '@/data/harnais'

export const HARNAIS_PATH = '/comparateur/harnais-chien'

export const TYPE_LABELS = {
  'anti-traction': 'Anti-traction',
  y: 'En Y',
  veste: 'Veste',
  sport: 'Sport',
  polyvalent: 'Polyvalent',
}

export const TYPE_HINTS = {
  'anti-traction': 'présenté par le fabricant comme limitant la traction',
  y: 'sangles en Y qui laissent les épaules libres',
  veste: 'plastron large et partie dos en selle',
  sport: 'pensé pour la course, la randonnée ou le canicross léger',
  polyvalent: 'usage quotidien, attache dos et poitrail',
}

export function harnaisPath(h) {
  return `${HARNAIS_PATH}/${h.slug}`
}

export function harnaisName(h) {
  return `${h.brand} ${h.model}`
}

export function getHarnaisBySlug(slug) {
  return HARNAIS.find((h) => h.slug === slug) || null
}

export function harnaisBrands() {
  return [...new Set(HARNAIS.map((h) => h.brand))].sort((a, b) => a.localeCompare(b, 'fr'))
}

export function sortHarnais(list) {
  return [...list].sort((a, b) => a.brand.localeCompare(b.brand, 'fr') || a.model.localeCompare(b.model, 'fr'))
}

/** Plage de tour de poitrail couverte par toutes les tailles du modèle. */
export function girthRange(h) {
  const s = h.sizes.filter((x) => x.girth_min_cm != null && x.girth_max_cm != null)
  return { min: Math.min(...s.map((x) => x.girth_min_cm)), max: Math.max(...s.map((x) => x.girth_max_cm)) }
}

export function fmtCm(n) {
  return String(n).replace('.', ',')
}

export function attachLabel(h) {
  if (!h.attach_points || h.attach_points.length === 0) return 'Non précisé'
  const label = h.attach_points.join(' et ')
  return label.charAt(0).toUpperCase() + label.slice(1)
}

export function yesNo(v) {
  if (v === true) return 'Oui'
  if (v === false) return 'Non'
  return 'Non précisé'
}

/** Tailles d'un modèle qui conviennent à un tour de poitrail donné (en cm). */
export function sizesForGirth(h, girth) {
  return h.sizes.filter((s) => s.girth_min_cm != null && girth >= s.girth_min_cm && girth <= s.girth_max_cm)
}

/** Données sérialisables pour le composant client (outil de taille et tableau). */
export function harnaisRows(list = HARNAIS) {
  return sortHarnais(list).map((h) => ({
    slug: h.slug,
    name: harnaisName(h),
    brand: h.brand,
    type: h.type,
    typeLabel: TYPE_LABELS[h.type],
    attach: attachLabel(h),
    front: Boolean(h.attach_points && h.attach_points.includes('poitrail')),
    handle: h.handle === true,
    reflective: h.reflective === true,
    adjust: h.adjust_points,
    range: girthRange(h),
    sizes: h.sizes.map((s) => ({ label: s.label, min: s.girth_min_cm, max: s.girth_max_cm })),
    amazon: Boolean(h.amazon_asin),
  }))
}

export function similarHarnais(h, n = 3) {
  const r = girthRange(h)
  return HARNAIS.filter((x) => x.slug !== h.slug)
    .map((x) => {
      const xr = girthRange(x)
      const overlap = Math.max(0, Math.min(r.max, xr.max) - Math.max(r.min, xr.min))
      return { x, score: (x.type === h.type ? 100 : 0) + overlap }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((o) => o.x)
}

export const HARNAIS_SOURCES = {
  mesure: {
    label: 'Ruffwear – guide des tailles du harnais Front Range (mesure au plus large de la cage thoracique)',
    url: 'https://ruffwear.com/products/everyday-dog-harness-front-range',
  },
}

// Guides du blog liés depuis les fiches harnais (bloc « Nos guides pour aller plus loin »).
export const HARNAIS_GUIDES = [
  'promener-son-chien-frequence-duree-erreurs-a-eviter',
  'chien-qui-ne-veut-pas-marcher-causes-et-solutions',
  'canicross-debutant-comment-commencer-courir-avec-son-chien',
]
