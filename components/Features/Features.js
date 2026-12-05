'use client'
import Image from 'next/image'
import { m } from 'motion/react'
import Reveal, { EASE } from '@/components/Motion/Reveal'
import SplitText from '@/components/Motion/SplitText'
import { BowlIcon, DnaIcon, RunIcon, SunIcon } from '@/components/Icons/Icons'
import styles from './Features.module.css'

// Cursor-following spotlight: writes the pointer position into CSS variables.
const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.5 } }

/* ---------- Mini visuals ---------- */

function ActivityVisual() {
  const bars = [40, 65, 50, 85, 70, 95, 60]
  return (
    <m.div className={styles.bars} {...inView}>
      {bars.map((h, i) => (
        <m.span
          key={i}
          className={i === 5 ? styles.barActive : styles.bar}
          variants={{
            hidden: { scaleY: 0 },
            show: { scaleY: h / 100, transition: { duration: 0.9, ease: EASE, delay: 0.2 + i * 0.06 } },
          }}
        />
      ))}
    </m.div>
  )
}

function RationVisual() {
  const r = 34
  const c = 2 * Math.PI * r
  return (
    <m.div className={styles.ring} {...inView}>
      <svg viewBox="0 0 80 80" width="96" height="96" aria-hidden="true">
        <circle cx="40" cy="40" r={r} className={styles.ringTrack} />
        <m.circle
          cx="40"
          cy="40"
          r={r}
          className={styles.ringFill}
          strokeDasharray={c}
          variants={{
            hidden: { strokeDashoffset: c },
            show: { strokeDashoffset: c * 0.22, transition: { duration: 1.6, ease: EASE, delay: 0.3 } },
          }}
        />
      </svg>
      <div className={styles.ringLabel}>
        <strong>280 g</strong>
        <span>par jour</span>
      </div>
    </m.div>
  )
}

function BreedVisual() {
  return (
    <div className={styles.breedVisual}>
      <div className={styles.breedBig}>Toutes</div>
      <div className={styles.breedSub}>les races, y compris les croisés</div>
    </div>
  )
}

function WeatherVisual() {
  return (
    <m.div className={styles.weather} {...inView}>
      <m.div
        className={styles.weatherChip}
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.2 } },
        }}
      >
        <span className={styles.weatherSun}><SunIcon size={20} /></span>
        <div>
          <strong>34°C à Lyon</strong>
          <span>Forte chaleur cet après-midi</span>
        </div>
      </m.div>
      <m.div
        className={`${styles.weatherChip} ${styles.weatherChipGold}`}
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.45 } },
        }}
      >
        <span className={styles.weatherCheck}>→</span>
        <div>
          <strong>Balade décalée à 20h30</strong>
          <span>+ eau fraîche, parcours ombragé</span>
        </div>
      </m.div>
    </m.div>
  )
}

const features = [
  {
    Icon: RunIcon,
    title: 'Des sorties adaptées à sa race et à son âge',
    desc: 'Chaque race a ses besoins propres. Un Border Collie ne se promène pas comme un Bouledogue. Canymo adapte tout automatiquement.',
    Visual: ActivityVisual,
    size: 'wide',
    photo: {
      src: '/images/chien-course-herbe.jpg',
      alt: "Chien au pelage roux courant joyeusement dans les hautes herbes d'un pré",
      position: '50% 40%',
    },
  },
  {
    Icon: BowlIcon,
    title: 'Une ration de croquettes calculée pour lui',
    desc: 'Rations calculées au gramme près selon le poids actuel, le poids cible et le niveau d\'activité.',
    Visual: RationVisual,
    size: 'tall',
  },
  {
    Icon: DnaIcon,
    title: 'Adapté à chaque race',
    desc: 'Prédispositions génétiques, pathologies fréquentes, rythmes naturels : Canymo prend en charge toutes les races, y compris les croisés.',
    Visual: BreedVisual,
    size: 'tall',
  },
  {
    Icon: SunIcon,
    title: 'Météo intégrée',
    desc: 'Pas de balade par 35°C avec un Carlin. Canymo consulte la météo locale et ajuste les recommandations en temps réel.',
    Visual: WeatherVisual,
    size: 'wide',
    photo: {
      src: '/images/golden-retriever-coucher-soleil.jpg',
      alt: 'Golden Retriever marchant sur un chemin de terre baigné par la lumière du coucher de soleil',
      position: '60% 50%',
    },
  },
]

export default function Features() {
  return (
    <section className={styles.section}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.header}>
          <Reveal as="span" className={styles.eyebrow}>Fonctionnalités</Reveal>
          <h2 className={styles.title}>
            <SplitText
              inView
              lines={[
                { text: 'Ration, exercice, météo :' },
                { text: 'tout est adapté à ton chien', className: styles.accent },
              ]}
            />
          </h2>
        </div>

        <div className={styles.grid}>
          {features.map(({ Icon, title, desc, Visual, size, photo }, i) => (
            <m.article
              key={title}
              className={`${styles.card} ${styles[size]}`}
              onPointerMove={spotlight}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE, delay: (i % 2) * 0.12 }}
            >
              {photo && (
                <div className={styles.cardPhoto}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 680px) 100vw, 60vw"
                    style={{ objectFit: 'cover', objectPosition: photo.position }}
                  />
                </div>
              )}
              <div className={styles.cardText}>
                <div className={styles.iconBox}><Icon size={22} /></div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
              </div>
              <div className={styles.visual}>
                <Visual />
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}
