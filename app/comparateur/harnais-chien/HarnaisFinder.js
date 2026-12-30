'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import styles from './harnais.module.css'

const PATH = '/comparateur/harnais-chien'

function cm(n) {
  return String(n).replace('.', ',')
}

/**
 * Outil de taille : le visiteur entre le tour de poitrail de son chien,
 * l'outil affiche pour chaque harnais la ou les tailles du fabricant qui conviennent.
 */
export default function HarnaisFinder({ rows }) {
  const [girth, setGirth] = useState('')
  const [frontOnly, setFrontOnly] = useState(false)
  const [handleOnly, setHandleOnly] = useState(false)

  const g = Number(String(girth).replace(',', '.'))
  const hasGirth = g >= 15 && g <= 150

  const results = useMemo(() => rows
    .filter((r) => (!frontOnly || r.front) && (!handleOnly || r.handle))
    .map((r) => ({ ...r, fit: hasGirth ? r.sizes.filter((s) => s.min != null && g >= s.min && g <= s.max) : null }))
    .filter((r) => !hasGirth || r.fit.length > 0), [rows, frontOnly, handleOnly, hasGirth, g])

  return (
    <div className={styles.finder}>
      <div className={styles.finderInputs}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Tour de poitrail de ton chien</span>
          <span className={styles.cmInput}>
            <input
              type="number"
              inputMode="decimal"
              min="15"
              max="150"
              step="0.5"
              placeholder="ex. 62"
              value={girth}
              onChange={(e) => setGirth(e.target.value)}
              aria-label="Tour de poitrail en centimètres"
            />
            <span>cm</span>
          </span>
        </label>
        <div className={styles.checks}>
          <label><input type="checkbox" checked={frontOnly} onChange={(e) => setFrontOnly(e.target.checked)} /> Attache au poitrail</label>
          <label><input type="checkbox" checked={handleOnly} onChange={(e) => setHandleOnly(e.target.checked)} /> Avec poignée</label>
        </div>
      </div>

      <p className={styles.finderCount} aria-live="polite">
        {hasGirth
          ? `${results.length} harnais existent à la taille d’un chien de ${cm(g)} cm de tour de poitrail.`
          : `${results.length} harnais. Entre le tour de poitrail de ton chien pour voir la taille à choisir chez chaque fabricant.`}
      </p>

      <ul className={styles.results}>
        {results.map((r) => (
          <li key={r.slug}>
            <Link href={`${PATH}/${r.slug}`} className={styles.result}>
              <span className={styles.resultMain}>
                <span className={styles.resultName}>{r.name}</span>
                <span className={styles.resultMeta}>{r.typeLabel} · attache {r.attach.toLowerCase()}{r.handle ? ' · poignée' : ''}</span>
              </span>
              <span className={styles.resultSize}>
                {hasGirth ? (
                  <>
                    <span className={styles.resultSizeLabel}>Taille {r.fit.map((s) => s.label).join(' ou ')}</span>
                    <span className={styles.resultSizeRange}>{r.fit.map((s) => `${cm(s.min)}–${cm(s.max)} cm`).join(' · ')}</span>
                  </>
                ) : (
                  <>
                    <span className={styles.resultSizeLabel}>{r.sizes.length} tailles</span>
                    <span className={styles.resultSizeRange}>{cm(r.range.min)} à {cm(r.range.max)} cm</span>
                  </>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {hasGirth && results.length === 0 && (
        <p className={styles.finderEmpty}>Aucun harnais du comparateur n’existe à cette taille avec ces filtres. Vérifie ta mesure ou retire un filtre.</p>
      )}
    </div>
  )
}

/** Variante pour une fiche : quelle taille de ce harnais pour mon chien ? */
export function ModelSizeFinder({ sizes, name }) {
  const [girth, setGirth] = useState('')
  const g = Number(String(girth).replace(',', '.'))
  const hasGirth = g >= 15 && g <= 150
  const fit = hasGirth ? sizes.filter((s) => s.min != null && g >= s.min && g <= s.max) : []

  return (
    <div className={styles.modelFinder}>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>Tour de poitrail de ton chien</span>
        <span className={styles.cmInput}>
          <input
            type="number"
            inputMode="decimal"
            min="15"
            max="150"
            step="0.5"
            placeholder="ex. 62"
            value={girth}
            onChange={(e) => setGirth(e.target.value)}
            aria-label={`Tour de poitrail pour choisir la taille du ${name}`}
          />
          <span>cm</span>
        </span>
      </label>
      <div className={styles.modelResult} aria-live="polite">
        {!hasGirth && <span>Entre sa mesure pour voir la taille à choisir.</span>}
        {hasGirth && fit.length > 0 && (
          <>
            <span className={styles.resultLabel}>Taille à choisir</span>
            <span className={styles.modelResultValue}>{fit.map((s) => s.label).join(' ou ')}</span>
            {fit.length > 1 && <span className={styles.modelResultNote}>Ta mesure est couverte par deux tailles : vérifie le conseil du fabricant sous le tableau des tailles.</span>}
          </>
        )}
        {hasGirth && fit.length === 0 && <span>Ce modèle n’existe pas pour un tour de poitrail de {cm(g)} cm.</span>}
      </div>
    </div>
  )
}
