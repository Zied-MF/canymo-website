'use client'

import { useMemo, useRef, useState } from 'react'
import { ArrowIcon } from '@/components/Icons/Icons'
import {
  GROWTH_BREEDS, GROWTH_SIZES, PROJECTION_MONTHS, PUPPY_MAX_WEEKS, PUPPY_MIN_WEEKS, WEEKS_PER_MONTH,
  adultShare, estimateAdultWeight, fmtNum, getGrowthBreed, weeksToMonths,
} from '@/lib/outils'
import styles from '../outils.module.css'

const parse = (v) => Number(String(v).replace(',', '.'))

export default function PuppyWeightCalculator() {
  const [breedKey, setBreedKey] = useState('labrador')
  const [age, setAge] = useState('')
  const [unit, setUnit] = useState('semaines')
  const [weight, setWeight] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const resultRef = useRef(null)

  const breed = getGrowthBreed(breedKey)

  const result = useMemo(() => {
    if (!submitted || !breed) return null
    const a = parse(age)
    const w = parse(weight)
    const errors = []
    if (!a || a <= 0) errors.push('Indique l’âge de ton chiot.')
    if (!w || w <= 0) errors.push('Indique le poids actuel de ton chiot, en kilos.')
    const weeks = unit === 'mois' ? a * WEEKS_PER_MONTH : a
    if (a > 0 && weeks < PUPPY_MIN_WEEKS - 1e-9) errors.push('Le calcul commence à 8 semaines (2 mois) : c’est l’âge à partir duquel les chiots de l’étude ont été suivis.')
    if (a > 0 && weeks > PUPPY_MAX_WEEKS + 1e-9) errors.push('Au-delà de 18 mois, ton chien a fini sa croissance : son poids actuel est son poids adulte.')
    if (w > 120) errors.push('Vérifie le poids : il doit être indiqué en kilos.')
    if (errors.length) return { errors }
    const est = estimateAdultWeight(breed, weeks, w)
    const projection = PROJECTION_MONTHS
      .filter((m) => m * WEEKS_PER_MONTH > weeks && m * WEEKS_PER_MONTH <= breed.t99 + WEEKS_PER_MONTH * 3)
      .map((m) => ({ months: m, kg: est.adult * adultShare(breed, m * WEEKS_PER_MONTH) }))
    return { errors: [], weeks, months: weeksToMonths(weeks), ...est, projection }
  }, [submitted, breed, age, unit, weight])

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    }
  }

  const ok = result && result.errors.length === 0
  const kg = (n) => `${fmtNum(n, n < 10 ? 1 : 0)} kg`

  return (
    <div className={styles.calc}>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <label className={styles.field}>
          <span className={styles.label}>Race de référence</span>
          <select className={styles.input} value={breedKey} onChange={(e) => setBreedKey(e.target.value)}>
            {GROWTH_SIZES.map((size) => (
              <optgroup key={size} label={size}>
                {GROWTH_BREEDS.filter((b) => b.size === size).map((b) => (
                  <option key={b.key} value={b.key}>{b.name}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <span className={styles.help}>
            Les 12 races dont la courbe de croissance a été publiée. Pour un croisé ou une autre race, choisis celle
            dont le gabarit adulte attendu est le plus proche.
          </span>
        </label>

        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Âge du chiot</span>
            <span className={styles.unitRow}>
              <input className={styles.input} inputMode="decimal" placeholder={unit === 'mois' ? 'ex. 3' : 'ex. 12'} value={age} onChange={(e) => setAge(e.target.value)} required />
              <select className={styles.input} value={unit} onChange={(e) => setUnit(e.target.value)} aria-label="Unité de l’âge">
                <option value="semaines">semaines</option>
                <option value="mois">mois</option>
              </select>
            </span>
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Poids actuel (kg)</span>
            <input className={styles.input} inputMode="decimal" placeholder="ex. 8,5" value={weight} onChange={(e) => setWeight(e.target.value)} required />
          </label>
        </div>

        <button type="submit" className={`btn btn--primary btn--arrow ${styles.submit}`}>
          <span>Estimer son poids adulte</span>
          <span className="btn__arrow"><ArrowIcon size={18} /></span>
        </button>
      </form>

      <div className={styles.result} aria-live="polite" ref={resultRef}>
        {!result && (
          <div className={styles.placeholder}>
            <p className={styles.placeholderTitle}>Son poids adulte apparaîtra ici</p>
            <p>Choisis la race de référence, indique l’âge et le poids de ton chiot, puis lance le calcul. Aucune inscription n’est demandée.</p>
          </div>
        )}

        {result && !ok && (
          <div className={styles.errors}>
            {result.errors.map((e) => <p key={e}>{e}</p>)}
          </div>
        )}

        {ok && (
          <>
            <p className={styles.resultEyebrow}>Poids adulte estimé</p>
            <p className={styles.resultMain}>
              <strong>{kg(result.adult)}</strong>
              selon la courbe du {breed.name.toLowerCase()}
            </p>
            <p className={styles.resultSub}>
              À {fmtNum(result.weeks, 0)} semaines (environ {fmtNum(result.months, 1)} mois), un chiot de cette race a
              atteint en moyenne {fmtNum(result.share * 100, 0)} % de son poids adulte.
            </p>
            <ul className={styles.resultList}>
              <li><span>Poids adulte à 99 % vers</span><strong>{fmtNum(weeksToMonths(breed.t99), 0)} mois</strong></li>
              <li><span>Moitié du poids adulte vers</span><strong>{fmtNum(weeksToMonths(breed.x0), 1)} mois</strong></li>
            </ul>

            {result.projection.length > 0 && (
              <>
                <p className={styles.resultEyebrow}>Poids attendu par âge</p>
                <table className={styles.projection}>
                  <tbody>
                    {result.projection.map((p) => (
                      <tr key={p.months}><td>{p.months} mois</td><td>{kg(p.kg)}</td></tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}

            <div className={styles.note}>
              {result.reached ? (
                <p className={styles.warn}>
                  À cet âge, les chiots de cette race ont atteint 99 % de leur poids adulte : le poids actuel de ton chien est
                  déjà très proche de son poids adulte.
                </p>
              ) : result.share < 0.35 ? (
                <p className={styles.warn}>
                  Estimation très approximative : ton chiot n’a encore qu’environ {fmtNum(result.share * 100, 0)} % de son poids
                  adulte, donc la moindre erreur compte. 100 g de plus ou de moins sur la balance changent l’estimation
                  d’environ {kg(result.errorPer100g)}. Refais le calcul dans quelques semaines.
                </p>
              ) : (
                <p>
                  100 g de plus ou de moins sur la balance changent l’estimation d’environ {kg(result.errorPer100g)}.
                </p>
              )}
            </div>
            <div className={styles.adjust}>
              <p>
                <strong>C’est une moyenne de race, pas une promesse.</strong> Pèse ton chiot chaque semaine et montre sa courbe à
                ton vétérinaire : c’est lui qui dira si sa croissance est régulière.
              </p>
              <a href="https://app.canymo.com" className="btn btn--gold btn--arrow">
                <span>Suivre son poids dans l’app</span>
                <span className="btn__arrow"><ArrowIcon size={18} /></span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
