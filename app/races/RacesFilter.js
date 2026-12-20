'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowIcon } from '@/components/Icons/Icons'
import styles from './races.module.css'

// Filtres du hub /races. Toutes les cartes sont dans le HTML initial (filtre « Toutes les races ») :
// les filtres ne font que masquer des cartes, Google voit toujours la liste complète.
export default function RacesFilter({ races, filters, ariaLabel = 'Filtrer les races', unit = 'fiche', cta = 'Voir la fiche' }) {
  const [active, setActive] = useState('tous')
  const current = filters.find((f) => f.key === active) || filters[0]
  const visible = races.filter((r) => current.keys.includes(r.slug))

  return (
    <>
      <div className={styles.filters} role="group" aria-label={ariaLabel}>
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`${styles.filter} ${f.key === active ? styles.filterActive : ''}`}
            aria-pressed={f.key === active}
            onClick={() => setActive(f.key)}
          >
            {f.label} ({f.keys.length})
          </button>
        ))}
      </div>
      <p className={styles.count} aria-live="polite">
        {visible.length} {unit}{visible.length > 1 ? 's' : ''}
      </p>
      <ul className={styles.cards}>
        {visible.map((r) => (
          <li key={r.slug}>
            <Link href={r.href} className={styles.card}>
              <span className={styles.cardTag} style={r.tagColor ? { color: r.tagColor } : undefined}>{r.tag}</span>
              <span className={styles.cardName}>{r.name}</span>
              <span className={styles.cardFacts}>{r.facts}</span>
              <span className={styles.cardCta}>{cta} <ArrowIcon size={14} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
