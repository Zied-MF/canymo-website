'use client'
import { m } from 'motion/react'
import Reveal, { EASE } from '@/components/Motion/Reveal'
import Magnetic from '@/components/Motion/Magnetic'
import { ArrowIcon } from '@/components/Icons/Icons'
import styles from './EarlyBird.module.css'

const TOTAL = 30
const TAKEN = 1

export default function EarlyBird() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <Reveal y={60} amount={0.2}>
          <div className={styles.card}>
            <div className={styles.orb} aria-hidden="true" />

            <div className={styles.left}>
              <div className={styles.badge}>Offre Early Bird</div>
              <h2 className={styles.title}>
                Les 30 premiers inscrits<br />
                <span className={styles.accent}>6 mois d'accès Pro offerts</span>
              </h2>
              <p className={styles.desc}>
                Tu fais partie des premiers à découvrir Canymo ? On t'offre 6 mois Pro
                sans engagement. Pas de carte bancaire requise.
              </p>
              <div className={styles.actions}>
                <Magnetic>
                  <a href="#" className={styles.btn}>
                    <span>Réserver ma place gratuite</span>
                    <span className={styles.btnArrow}><ArrowIcon size={18} /></span>
                  </a>
                </Magnetic>
                <p className={styles.legal}>Sans engagement · Annulable à tout moment</p>
              </div>
            </div>

            <div className={styles.right}>
              <div className={styles.spots}>
                <span className={styles.spotsNum}>{TOTAL - TAKEN}</span>
                <span className={styles.spotsLabel}>places<br />restantes</span>
              </div>
              <m.ul
                className={styles.seats}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={{ show: { transition: { staggerChildren: 0.025, delayChildren: 0.3 } } }}
                aria-label={`${TAKEN} place prise sur ${TOTAL}`}
              >
                {Array.from({ length: TOTAL }, (_, i) => (
                  <m.li
                    key={i}
                    className={i < TAKEN ? styles.seatTaken : styles.seat}
                    variants={{
                      hidden: { scale: 0, opacity: 0 },
                      show: { scale: 1, opacity: 1, transition: { duration: 0.5, ease: EASE } },
                    }}
                  />
                ))}
              </m.ul>
              <p className={styles.barHint}>{TAKEN} place déjà prise sur {TOTAL}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
