'use client'

import { useMemo, useRef, useState } from 'react'
import { ArrowIcon } from '@/components/Icons/Icons'
import {
  AGE_MAX_YEARS, AGE_MIN_YEARS, AGE_STUDY_MAX, SIZES, avmaMediumHumanAge, epigeneticHumanAge, lifeStage,
} from '@/lib/outils'
import styles from '../outils.module.css'

const YEARS = Array.from({ length: AGE_MAX_YEARS + 1 }, (_, i) => i)
const MONTHS = Array.from({ length: 12 }, (_, i) => i)

function ageLabel(y, m) {
  const parts = []
  if (y > 0) parts.push(`${y} an${y > 1 ? 's' : ''}`)
  if (m > 0) parts.push(`${m} mois`)
  return parts.join(' et ')
}

export default function AgeCalculator() {
  const [years, setYears] = useState(3)
  const [months, setMonths] = useState(0)
  const [size, setSize] = useState('moyen')
  const [submitted, setSubmitted] = useState(false)
  const resultRef = useRef(null)

  const result = useMemo(() => {
    if (!submitted) return null
    const dogYears = years + months / 12
    if (dogYears < AGE_MIN_YEARS - 1e-9) return { error: 'Le calcul commence à 2 mois : avant cet âge, la formule scientifique ne donne pas de résultat fiable.' }
    if (dogYears > AGE_MAX_YEARS) return { error: `Indique un âge de ${AGE_MAX_YEARS} ans au plus.` }
    return {
      dogYears,
      label: ageLabel(years, months),
      epigenetic: Math.max(0, Math.round(epigeneticHumanAge(dogYears))),
      avma: size === 'moyen' ? avmaMediumHumanAge(dogYears) : null,
      stage: lifeStage(dogYears, size),
      beyondStudy: dogYears > AGE_STUDY_MAX,
    }
  }, [submitted, years, months, size])

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    }
  }

  return (
    <div className={styles.calc}>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Âge de ton chien</legend>
          <div className={styles.row}>
            <label className={styles.field}>
              <span className={styles.label}>Années</span>
              <select className={styles.input} value={years} onChange={(e) => setYears(Number(e.target.value))}>
                {YEARS.map((y) => <option key={y} value={y}>{y} an{y > 1 ? 's' : ''}</option>)}
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Mois</span>
              <select className={styles.input} value={months} onChange={(e) => setMonths(Number(e.target.value))}>
                {MONTHS.map((m) => <option key={m} value={m}>{m} mois</option>)}
              </select>
            </label>
          </div>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Sa taille adulte</legend>
          <div className={`${styles.cards} ${styles.cards4}`}>
            {Object.entries(SIZES).map(([key, s]) => (
              <label key={key} className={`${styles.card} ${size === key ? styles.cardActive : ''}`}>
                <input type="radio" name="size" value={key} checked={size === key} onChange={() => setSize(key)} />
                <strong>{s.label}</strong>
                <span>{s.range}</span>
              </label>
            ))}
          </div>
          <span className={styles.help}>
            Catégories de l’AVMA (en livres sur la source). La taille sert à situer l’âge senior.
          </span>
        </fieldset>

        <button type="submit" className={`btn btn--primary btn--arrow ${styles.submit}`}>
          <span>Calculer son âge humain</span>
          <span className="btn__arrow"><ArrowIcon size={18} /></span>
        </button>
      </form>

      <div className={styles.result} aria-live="polite" ref={resultRef}>
        {!result && (
          <div className={styles.placeholder}>
            <p className={styles.placeholderTitle}>Son âge humain apparaîtra ici</p>
            <p>Choisis l’âge de ton chien et sa taille adulte, puis lance le calcul. Aucune inscription n’est demandée.</p>
          </div>
        )}

        {result?.error && (
          <div className={styles.errors}><p>{result.error}</p></div>
        )}

        {result && !result.error && (
          <>
            <p className={styles.resultEyebrow}>À {result.label}, ton chien a l’âge biologique d’un humain de</p>
            <p className={styles.resultMain}>
              <strong>{result.epigenetic} ans</strong>
              selon la formule épigénétique (2020)
            </p>
            <ul className={styles.resultList}>
              <li>
                <span>Repère AVMA (chien moyen)</span>
                <strong>{result.avma !== null ? `${Math.round(result.avma)} ans` : size === 'moyen' ? 'à partir de 1 an' : 'non publié pour sa taille'}</strong>
              </li>
              <li><span>Étape de vie</span><strong>{result.stage.label}</strong></li>
              <li><span>Âge senior (AVMA, taille {SIZES[size].label.toLowerCase()})</span><strong>{SIZES[size].senior[0]} à {SIZES[size].senior[1]} ans</strong></li>
            </ul>
            <div className={styles.note}>
              <p>Ton chien est {result.stage.key === 'chiot' ? 'un chiot' : 'à l’étape « ' + result.stage.label.toLowerCase() + ' »'} : {result.stage.text}</p>
              {result.beyondStudy && (
                <p className={styles.warn}>
                  Au-delà de {AGE_STUDY_MAX} ans, on sort des âges étudiés : le résultat de la formule est une extrapolation.
                </p>
              )}
            </div>
            <div className={styles.adjust}>
              <p>
                <strong>Deux méthodes, deux résultats.</strong> La formule de 2020 vient de l’horloge épigénétique de labradors ;
                le tableau de l’AVMA est un repère simple pour un chien de taille moyenne. Aucune ne remplace l’avis de ton vétérinaire.
              </p>
              <a href="https://app.canymo.com" className="btn btn--gold btn--arrow">
                <span>Suivre sa santé dans l’app</span>
                <span className="btn__arrow"><ArrowIcon size={18} /></span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
