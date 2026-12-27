'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import styles from './comparateur.module.css'

// Tableau du comparateur. Toutes les lignes sont dans le HTML initial : les filtres et le tri
// ne font que masquer ou réordonner des lignes, Google voit toujours la liste complète.

const COLUMNS = [
  { key: 'rpc', label: 'Protéines / 1 000 kcal', unit: 'g' },
  { key: 'protein', label: 'Protéines', unit: '%' },
  { key: 'fat', label: 'Matières grasses', unit: '%' },
  { key: 'fibre', label: 'Fibres', unit: '%' },
  { key: 'kcal', label: 'Énergie', unit: 'kcal/kg' },
]

const NEEDS = [
  ['sterilised', 'Stérilisé'],
  ['light', 'Light'],
  ['grainFree', 'Sans céréales'],
  ['hypoallergenic', 'Peau ou estomac sensible'],
]

function fmt(n, unit) {
  const digits = unit === '%' ? 1 : 0
  return `${Number(n).toLocaleString('fr-FR', { maximumFractionDigits: digits })}${unit === '%' ? ' %' : ''}`
}

function sizeMatches(rowSize, wanted) {
  if (wanted === 'tous') return true
  if (rowSize === 'toutes') return true
  if (rowSize === 'moyen-grand') return wanted === 'moyen' || wanted === 'grand'
  return rowSize === wanted
}

export default function ComparateurTable({ rows, brands = [], showFilters = true, caption }) {
  const [age, setAge] = useState('tous')
  const [size, setSize] = useState('tous')
  const [brand, setBrand] = useState('tous')
  const [needs, setNeeds] = useState([])
  const [sort, setSort] = useState({ key: 'rpc', dir: -1 })

  const visible = useMemo(() => {
    const list = rows.filter((r) =>
      (age === 'tous' || r.age === age || r.age === 'tous')
      && sizeMatches(r.size, size)
      && (brand === 'tous' || r.brand === brand)
      && needs.every((n) => r[n]))
    return [...list].sort((a, b) => (a[sort.key] - b[sort.key]) * sort.dir || a.name.localeCompare(b.name, 'fr'))
  }, [rows, age, size, brand, needs, sort])

  const toggleNeed = (key) => setNeeds((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]))
  const sortBy = (key) => setSort((cur) => (cur.key === key ? { key, dir: -cur.dir } : { key, dir: -1 }))
  const reset = () => { setAge('tous'); setSize('tous'); setBrand('tous'); setNeeds([]) }

  return (
    <div>
      {showFilters && (
        <form className={styles.filterBar} onSubmit={(e) => e.preventDefault()} aria-label="Filtrer les croquettes">
          <label className={styles.field}>
            <span>Âge</span>
            <select value={age} onChange={(e) => setAge(e.target.value)}>
              <option value="tous">Tous</option>
              <option value="chiot">Chiot</option>
              <option value="adulte">Adulte</option>
              <option value="senior">Senior</option>
            </select>
          </label>
          <label className={styles.field}>
            <span>Taille</span>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="tous">Toutes</option>
              <option value="mini">Petit chien</option>
              <option value="moyen">Chien moyen</option>
              <option value="grand">Grand chien</option>
            </select>
          </label>
          {brands.length > 1 && (
            <label className={styles.field}>
              <span>Marque</span>
              <select value={brand} onChange={(e) => setBrand(e.target.value)}>
                <option value="tous">Toutes</option>
                {brands.map((b) => <option key={b.key} value={b.key}>{b.name}</option>)}
              </select>
            </label>
          )}
          <fieldset className={styles.needs}>
            <legend>Besoin</legend>
            {NEEDS.map(([key, label]) => (
              <label key={key} className={`${styles.need} ${needs.includes(key) ? styles.needActive : ''}`}>
                <input type="checkbox" checked={needs.includes(key)} onChange={() => toggleNeed(key)} />
                {label}
              </label>
            ))}
          </fieldset>
        </form>
      )}

      <p className={styles.count} aria-live="polite">
        {visible.length} référence{visible.length > 1 ? 's' : ''}
        {showFilters && visible.length < rows.length && (
          <> · <button type="button" className={styles.resetBtn} onClick={reset}>tout afficher</button></>
        )}
      </p>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          {caption && <caption className={styles.caption}>{caption}</caption>}
          <thead>
            <tr>
              <th scope="col">Croquettes</th>
              {COLUMNS.map((c) => (
                <th key={c.key} scope="col" aria-sort={sort.key === c.key ? (sort.dir < 0 ? 'descending' : 'ascending') : 'none'}>
                  <button type="button" className={styles.sortBtn} onClick={() => sortBy(c.key)}>
                    {c.label}{sort.key === c.key ? (sort.dir < 0 ? ' ↓' : ' ↑') : ''}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.slug}>
                <th scope="row">
                  <Link href={r.href} className={styles.productLink}>{r.name}</Link>
                  <span className={styles.rowMeta}>{r.ageLabel} · {r.sizeLabel}{r.tags.length ? ` · ${r.tags.join(', ')}` : ''}</span>
                </th>
                {COLUMNS.map((c) => <td key={c.key}>{fmt(r[c.key], c.unit)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {visible.length === 0 && <p className={styles.empty}>Aucune référence ne correspond à ces filtres pour l’instant.</p>}
    </div>
  )
}
