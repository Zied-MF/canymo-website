import Link from 'next/link'
import { CATEGORY_COLORS, CATEGORY_HUBS, hubPath } from '@/data/categories'
import styles from './CategoryNav.module.css'

/**
 * Pastilles de navigation entre le blog et ses hubs de catégorie.
 * Ce sont de vrais liens (crawlables), pas des filtres en JavaScript.
 * `active` : slug du hub courant, ou null sur /blog (« Tous »).
 */
export default function CategoryNav({ active = null }) {
  return (
    <nav aria-label="Catégories du blog" className={styles.bar}>
      <Link
        href="/blog"
        className={`${styles.pill} ${active === null ? styles.pillActive : ''}`}
        aria-current={active === null ? 'page' : undefined}
      >
        Tous
      </Link>
      {CATEGORY_HUBS.map((hub) => {
        const isActive = hub.slug === active
        return (
          <Link
            key={hub.slug}
            href={hubPath(hub)}
            className={`${styles.pill} ${isActive ? styles.pillActive : ''}`}
            style={isActive ? { background: CATEGORY_COLORS[hub.category] } : undefined}
            aria-current={isActive ? 'page' : undefined}
          >
            {hub.label}
          </Link>
        )
      })}
    </nav>
  )
}
