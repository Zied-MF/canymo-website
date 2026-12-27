'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import styles from '../comparateur.module.css'

// Tableau filtrable du comparateur. Toutes les recettes sont dans le HTML initial
// (aucun filtre actif) : les filtres ne font que masquer des lignes, Google voit la liste complète.
// rows : [{ slug, href, name, brand, age, ageLabel, sizeLabel, protein, fat, fibre, kcal100, cereals, flags: {age, taille, besoin} }]
export default function ComparateurTable({ rows, groups, sorts, brands, showFilters = true }) {
  const [active, setActive] = useState({})
  const [brand, setBrand] = useState('')
  const [sort, setSort] = useState(sorts[0].key)

  const visible = useMemo(() => {
    let list = rows.filter((r) =>
      Object.entries(active).every(([group, option]) => !option || r.flags[group].includes(option)) &&
      (!brand || r.brand === brand))
    const l = [...list]
    if (sort === 'proteines') l.sort((a, b) => b.protein - a.protein || a.fat - b.fat)
    else if (sort === 'graisses') l.sort((a, b) => a.fat - b.fat)
    else if (sort === 'energie') l.sort((a, b) => a.kcal100 - b.kcal100)
    else if (sort === 'fibres') l.sort((a, b) => b.fibre - a.fibre)
    return l
  }, [rows, active, brand, sort])

  const toggle = (group, option) => setActive((a) => ({ ...a, [group]: a[group] === option ? null : option }))
  const anyFilter = brand || Object.values(active).some(Boolean)
  const fmt = (n) => Number(n).toLocaleString('fr-FR', { maximumFractionDigits: 1 })

  return (
    <>
      {showFilters && (
        <>
          <div className={styles.filterBar}>
            {groups.map((g) => (
              <fieldset key={g.key} className={styles.filterGroup}>
                <legend>{g.label}</legend>
                {g.options.map((o) => (
                  <button
                    key={o.key}
                    type="button"
                    className={`${styles.filter} ${active[g.key] === o.key ? styles.filterActive : ''}`}
                    aria-pressed={active[g.key] === o.key}
                    onClick={() => toggle(g.key, o.key)}
                  >
                    {o.label}
                  </button>
                ))}
              </fieldset>
            ))}
          </div>
          <div className={styles.selects}>
            <label>
              Marque
              <select className={styles.select} value={brand} onChange={(e) => setBrand(e.target.value)}>
                <option value="">Toutes</option>
                {brands.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </label>
            <label>
              Trier par
              <select className={styles.select} value={sort} onChange={(e) => setSort(e.target.value)}>
                {sorts.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
              </select>
            </label>
            {anyFilter && (
              <button type="button" className={styles.reset} onClick={() => { setActive({}); setBrand('') }}>
                Effacer les filtres
              </button>
            )}
          </div>
        </>
      )}
      <p className={styles.count} aria-live="polite">
        {visible.length} recette{visible.length > 1 ? 's' : ''}
      </p>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Recette</th>
              <th scope="col">Pour</th>
              <th scope="col">Protéines</th>
              <th scope="col">Matières grasses</th>
              <th scope="col">Fibres</th>
              <th scope="col">Énergie</th>
              <th scope="col">Céréales</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.slug}>
                <td><Link href={r.href}>{r.name}</Link></td>
                <td>{r.ageLabel}<span className={styles.small}>{r.sizeLabel}</span></td>
                <td className={styles.num}>{fmt(r.protein)}{'\u00a0'}%</td>
                <td className={styles.num}>{fmt(r.fat)}{'\u00a0'}%</td>
                <td className={styles.num}>{fmt(r.fibre)}{'\u00a0'}%</td>
                <td className={styles.num}>{r.kcal100}{'\u00a0'}kcal<span className={styles.small}>pour 100 g</span></td>
                <td>{r.cereals}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
