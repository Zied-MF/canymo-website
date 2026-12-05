'use client'
import Reveal from '@/components/Motion/Reveal'
import Magnetic from '@/components/Motion/Magnetic'
import { ArrowIcon, CheckIcon } from '@/components/Icons/Icons'
import styles from './EarlyBird.module.css'

const PERKS = ['6 mois de Pro offerts', 'Pas de carte bancaire requise', 'Sans engagement, annulable à tout moment']

export default function EarlyBird() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <Reveal y={60} amount={0.2}>
          <div className={styles.card}>
            <div className={styles.orb} aria-hidden="true" />

            <div className={styles.left}>
              <div className={styles.badge}>Offre Early Bird</div>
              <p className={styles.title}>
                Les 30 premiers inscrits<br />
                <span className={styles.accent}>6 mois d'accès Pro offerts</span>
              </p>
              <p className={styles.desc}>
                Tu fais partie des premiers à découvrir Canymo ? On t'offre 6 mois Pro
                sans engagement. Pas de carte bancaire requise.
              </p>
              <div className={styles.actions}>
                <Magnetic>
                  <a href="https://app.canymo.com" className={styles.btn}>
                    <span>Réserver ma place gratuite</span>
                    <span className={styles.btnArrow}><ArrowIcon size={18} /></span>
                  </a>
                </Magnetic>
                <p className={styles.legal}>Sans engagement · Annulable à tout moment</p>
              </div>
            </div>

            <ul className={styles.right}>
              {PERKS.map((perk) => (
                <li key={perk} className={styles.perk}>
                  <span className={styles.perkIcon}><CheckIcon size={14} strokeWidth={3} /></span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
