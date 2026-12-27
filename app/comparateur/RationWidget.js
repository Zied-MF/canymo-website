'use client'

import { useState } from 'react'
import { ACTIVITY_LEVELS, computeRation } from '@/lib/ration'
import styles from './comparateur.module.css'

// Ration journalière pour CETTE croquette, avec la formule du calculateur de ration (lib/ration.js).
export default function RationWidget({ kcalPer100g, defaultWeight, productName }) {
  const [weight, setWeight] = useState(String(defaultWeight))
  const [neutered, setNeutered] = useState(false)
  const [activity, setActivity] = useState('normale')

  const w = Number(String(weight).replace(',', '.'))
  const r = computeRation({ weight: w, goal: 'maintenir', neutered, activity, kcalPer100g })
  const ok = r.errors.length === 0

  return (
    <div className={styles.widget}>
      <div className={styles.widgetFields}>
        <label className={styles.field}>
          <span>Poids de ton chien (kg)</span>
          <input type="number" inputMode="decimal" min="1" max="100" step="0.5" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </label>
        <label className={styles.field}>
          <span>Stérilisé</span>
          <select value={neutered ? 'oui' : 'non'} onChange={(e) => setNeutered(e.target.value === 'oui')}>
            <option value="non">Non</option>
            <option value="oui">Oui</option>
          </select>
        </label>
        <label className={styles.field}>
          <span>Activité</span>
          <select value={activity} onChange={(e) => setActivity(e.target.value)}>
            {Object.entries(ACTIVITY_LEVELS).map(([key, l]) => <option key={key} value={key}>{l.label} · {l.hint}</option>)}
          </select>
        </label>
      </div>
      <p className={styles.widgetResult} aria-live="polite">
        {ok
          ? <>Ration de {productName} : <strong>{r.grams} g par jour</strong>, soit {r.gramsPerMeal} g par repas en 2 repas ({r.kcal} kcal).</>
          : r.errors[0]}
      </p>
    </div>
  )
}
