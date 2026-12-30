'use client'

import { useState } from 'react'
import { computeRation, ACTIVITY_LEVELS } from '@/lib/ration'
import styles from './fiche.module.css'

/**
 * Mini-calculateur de ration d'une fiche recette : poids, stérilisation, activité.
 * Même formule que le calculateur de ration du site (lib/ration.js), objectif « maintenir ».
 */
export default function RationCalculator({ kcalPer100g, defaultWeight }) {
  const [weight, setWeight] = useState(String(defaultWeight))
  const [neutered, setNeutered] = useState(true)
  const [activity, setActivity] = useState('normale')

  const w = Number(String(weight).replace(',', '.'))
  const r = computeRation({ goal: 'maintenir', weight: w, neutered, activity, kcalPer100g, meals: 2 })
  const ok = r && (!r.errors || r.errors.length === 0)

  return (
    <div className={styles.calc}>
      <div className={styles.calcInputs}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Poids de ton chien</span>
          <span className={styles.weightInput}>
            <input
              type="number"
              inputMode="decimal"
              min="1"
              max="100"
              step="0.5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              aria-label="Poids de ton chien en kilos"
            />
            <span>kg</span>
          </span>
        </label>

        <fieldset className={styles.field}>
          <legend className={styles.fieldLabel}>Stérilisé ?</legend>
          <div className={styles.toggle}>
            <button type="button" className={neutered ? styles.toggleOn : ''} aria-pressed={neutered} onClick={() => setNeutered(true)}>Oui</button>
            <button type="button" className={!neutered ? styles.toggleOn : ''} aria-pressed={!neutered} onClick={() => setNeutered(false)}>Non</button>
          </div>
        </fieldset>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>Activité</span>
          <select value={activity} onChange={(e) => setActivity(e.target.value)} className={styles.select}>
            {Object.entries(ACTIVITY_LEVELS).map(([key, level]) => (
              <option key={key} value={key}>{level.label} : {level.hint.charAt(0).toLowerCase() + level.hint.slice(1)}</option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.calcResult} aria-live="polite">
        {ok ? (
          <>
            <span className={styles.resultLabel}>Ration par jour</span>
            <span className={styles.resultValue}>{r.grams}<small> g</small></span>
            <span className={styles.resultSub}>soit {r.gramsPerMeal} g matin et soir · {r.kcal} kcal</span>
          </>
        ) : (
          <span className={styles.resultError}>{r.errors[0]}</span>
        )}
      </div>
    </div>
  )
}
