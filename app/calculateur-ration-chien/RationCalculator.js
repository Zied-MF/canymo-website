'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ACTIVITY_LEVELS, GOALS, BREEDS, DEFAULT_KCAL_PER_100G, computeRation } from '@/lib/ration'
import { ArrowIcon } from '@/components/Icons/Icons'
import styles from './page.module.css'

function formatKg(n) {
  return n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })
}

export default function RationCalculator() {
  const [goal, setGoal] = useState('perdre')
  const [breed, setBreed] = useState('')
  const [weight, setWeight] = useState('')
  const [idealWeight, setIdealWeight] = useState('')
  const [neutered, setNeutered] = useState(true)
  const [activity, setActivity] = useState('normale')
  const [kcalPer100g, setKcalPer100g] = useState('')
  const [treats, setTreats] = useState(true)
  const [meals, setMeals] = useState(2)
  const [submitted, setSubmitted] = useState(false)
  const resultRef = useRef(null)

  const parse = (v) => Number(String(v).replace(',', '.'))

  const result = useMemo(() => {
    if (!submitted) return null
    return computeRation({
      goal,
      weight: parse(weight),
      idealWeight: goal === 'maintenir' ? parse(weight) : parse(idealWeight),
      neutered,
      activity,
      kcalPer100g: kcalPer100g === '' ? DEFAULT_KCAL_PER_100G : parse(kcalPer100g),
      treats,
      meals,
    })
  }, [submitted, goal, weight, idealWeight, neutered, activity, kcalPer100g, treats, meals])

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    // Sur mobile, le résultat est sous le formulaire : on l'amène à l'écran
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    }
  }

  const ok = result && result.errors.length === 0
  const range = breed ? BREEDS[breed] : null
  const fmt = (n) => String(n).replace('.', ',')

  const onBreed = (value) => {
    setBreed(value)
    const r = BREEDS[value]
    // Pré-remplit le poids idéal avec le milieu de la fourchette si le champ est vide
    if (r && idealWeight === '') setIdealWeight(fmt(Math.round(((r[0] + r[1]) / 2) * 2) / 2))
  }

  // Pré-remplissage depuis une fiche race : /calculateur-ration-chien?race=Labrador%20Retriever
  useEffect(() => {
    const race = new URLSearchParams(window.location.search).get('race')
    if (race && BREEDS[race]) {
      setBreed(race)
      const r = BREEDS[race]
      setIdealWeight(fmt(Math.round(((r[0] + r[1]) / 2) * 2) / 2))
    }
  }, [])

  // Lien vers l'app avec les données déjà saisies, pour ne pas les retaper
  const appUrl = (() => {
    if (!ok) return 'https://app.canymo.com'
    const q = new URLSearchParams({
      goal,
      weight: String(parse(weight)),
      ideal: String(goal === 'maintenir' ? parse(weight) : parse(idealWeight)),
      neutered: neutered ? '1' : '0',
      activity,
      kcal: String(result.kcalPer100g),
      src: 'calculateur',
    })
    if (breed) q.set('breed', breed)
    return `https://app.canymo.com/?${q.toString()}`
  })()

  return (
    <div className={styles.calc}>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Ton objectif</legend>
          <div className={styles.segmented} role="radiogroup">
            {Object.entries(GOALS).map(([key, label]) => (
              <label key={key} className={`${styles.segment} ${goal === key ? styles.segmentActive : ''}`}>
                <input type="radio" name="goal" value={key} checked={goal === key} onChange={() => setGoal(key)} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.field}>
          <span className={styles.label}>Race (facultatif)</span>
          <select className={styles.input} value={breed} onChange={(e) => onBreed(e.target.value)}>
            <option value="">Croisé, autre race ou je ne sais pas</option>
            {Object.keys(BREEDS).map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          {range && (
            <span className={styles.help}>
              Poids idéal habituel pour un {breed} : {fmt(range[0])} à {fmt(range[1])} kg. La race ne change pas le calcul : elle aide seulement à estimer le poids idéal.
            </span>
          )}
        </label>

        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Poids actuel (kg)</span>
            <input className={styles.input} inputMode="decimal" placeholder="ex. 18,5" value={weight} onChange={(e) => setWeight(e.target.value)} required />
          </label>
          {goal !== 'maintenir' && (
            <label className={styles.field}>
              <span className={styles.label}>Poids idéal (kg)</span>
              <input className={styles.input} inputMode="decimal" placeholder="ex. 15" value={idealWeight} onChange={(e) => setIdealWeight(e.target.value)} required />
              <span className={styles.help}>
                Pas sûr ? Demande à ton vétérinaire ou consulte notre{' '}
                <a href="/blog/poids-ideal-chien-race-tableau-complet">tableau du poids idéal par race</a>.
              </span>
            </label>
          )}
        </div>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Stérilisé ou castré ?</legend>
          <div className={styles.segmented} role="radiogroup">
            {[[true, 'Oui'], [false, 'Non']].map(([val, label]) => (
              <label key={label} className={`${styles.segment} ${neutered === val ? styles.segmentActive : ''}`}>
                <input type="radio" name="neutered" checked={neutered === val} onChange={() => setNeutered(val)} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Niveau d’activité</legend>
          <div className={styles.cards}>
            {Object.entries(ACTIVITY_LEVELS).map(([key, lvl]) => (
              <label key={key} className={`${styles.card} ${activity === key ? styles.cardActive : ''}`}>
                <input type="radio" name="activity" value={key} checked={activity === key} onChange={() => setActivity(key)} />
                <strong>{lvl.label}</strong>
                <span>{lvl.hint}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Énergie des croquettes (kcal pour 100 g)</span>
            <input className={styles.input} inputMode="decimal" placeholder={`${DEFAULT_KCAL_PER_100G} si tu ne sais pas`} value={kcalPer100g} onChange={(e) => setKcalPer100g(e.target.value)} />
            <span className={styles.help}>
              Sur le sac, cherche « énergie métabolisable ». Si elle est en kcal/kg, divise par 10.
            </span>
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Nombre de repas par jour</span>
            <select className={styles.input} value={meals} onChange={(e) => setMeals(Number(e.target.value))}>
              <option value={1}>1 repas</option>
              <option value={2}>2 repas</option>
              <option value={3}>3 repas</option>
            </select>
          </label>
        </div>

        <label className={styles.check}>
          <input type="checkbox" checked={treats} onChange={(e) => setTreats(e.target.checked)} />
          Je donne des friandises chaque jour (on réserve 10 % des calories pour elles)
        </label>

        <button type="submit" className={`btn btn--primary btn--arrow ${styles.submit}`}>
          <span>Calculer la ration</span>
          <span className="btn__arrow"><ArrowIcon size={18} /></span>
        </button>
      </form>

      <div className={styles.result} aria-live="polite" ref={resultRef}>
        {!result && (
          <div className={styles.placeholder}>
            <p className={styles.placeholderTitle}>Ta ration apparaîtra ici</p>
            <p>Remplis le poids de ton chien, son objectif et son niveau d’activité, puis lance le calcul. Aucune inscription n’est demandée.</p>
          </div>
        )}

        {result && !ok && (
          <div className={styles.errors}>
            {result.errors.map((e) => <p key={e}>{e}</p>)}
          </div>
        )}

        {ok && (
          <>
            <p className={styles.resultEyebrow}>Ration de départ conseillée</p>
            <p className={styles.resultMain}>
              <strong>{result.grams} g</strong> de croquettes par jour
            </p>
            <p className={styles.resultSub}>
              soit environ {result.gramsPerMeal} g par repas en {result.meals} repas
            </p>
            <ul className={styles.resultList}>
              <li><span>Besoin énergétique</span><strong>{result.kcal} kcal / jour</strong></li>
              {result.treatsKcal > 0 && <li><span>Budget friandises</span><strong>{result.treatsKcal} kcal max</strong></li>}
              <li><span>Croquettes à</span><strong>{result.kcalPer100g} kcal / 100 g</strong></li>
            </ul>

            {result.goal === 'perdre' && (
              <div className={styles.note}>
                <p>
                  À ce rythme, ton chien devrait perdre entre {formatKg(result.weeklyLossMin)} et {formatKg(result.weeklyLossMax)} kg par semaine,
                  soit environ <strong>{result.weeksMin} à {result.weeksMax} semaines</strong> pour atteindre son poids idéal.
                </p>
                {result.overweightPct >= 20 && (
                  <p className={styles.warn}>
                    Ton chien dépasse son poids idéal d’environ {result.overweightPct} %. Fais valider ce régime par ton vétérinaire
                    avant de commencer : il vérifiera qu’aucune maladie n’explique la prise de poids.
                  </p>
                )}
              </div>
            )}

            {result.goal === 'prendre' && (
              <div className={styles.note}>
                <p className={styles.warn}>
                  Un chien trop maigre doit d’abord être vu par un vétérinaire pour écarter une cause médicale.
                  Augmente la ration progressivement, sur une à deux semaines.
                </p>
              </div>
            )}

            <div className={styles.adjust}>
              <p>
                <strong>Cette ration est un point de départ.</strong> Pèse ton chien toutes les deux semaines :
                s’il perd moins de 1 % de son poids par semaine, baisse la ration d’environ 10 % ; s’il perd plus de 2 %, remonte-la.
                Canymo fait ce réajustement automatiquement à chaque pesée.
              </p>
              <a href={appUrl} className="btn btn--gold btn--arrow">
                <span>Suivre sa ration dans l’app</span>
                <span className="btn__arrow"><ArrowIcon size={18} /></span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
