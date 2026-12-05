'use client'
import { useEffect, useRef } from 'react'
import { animate, m, useInView } from 'motion/react'
import { EASE } from '@/components/Motion/Reveal'
import styles from './Stats.module.css'

function Counter({ value, decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) {
          ref.current.textContent = v.toFixed(decimals).replace('.', ',')
        }
      },
    })
    return () => controls.stop()
  }, [inView, value, decimals])

  // Server-render the final value so crawlers and no-JS users see it.
  return <span ref={ref}>{value.toFixed(decimals).replace('.', ',')}</span>
}

const stats = [
  {
    value: 59,
    suffix: '%',
    label: 'des chiens examinés par un vétérinaire aux États-Unis sont en surpoids (APOP, 2022)',
  },
  {
    text: 'Toutes',
    suffix: '',
    label: 'les races sont prises en charge, y compris les croisés',
  },
  {
    value: 2.5,
    decimals: 1,
    suffix: ' ans',
    label: "d'espérance de vie en moins, au maximum, pour un chien en surpoids (Univ. de Liverpool, 2019)",
  },
]

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {stats.map((s, i) => (
          <m.div
            key={s.label}
            className={styles.item}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
          >
            <div className={styles.number}>
              {s.text ? <span className={styles.suffix}>{s.text}</span> : <Counter value={s.value} decimals={s.decimals} />}
              {s.suffix && <span className={styles.suffix}>{s.suffix}</span>}
            </div>
            <m.div
              className={styles.rule}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.3 + i * 0.12 }}
            />
            <div className={styles.label}>{s.label}</div>
          </m.div>
        ))}
      </div>
      <p className={styles.sources}>
        Sources :{' '}
        <a href="https://petobesityprevention.org/2022-state-of-pet-obesity-report-summary" target="_blank" rel="noopener noreferrer">
          Association for Pet Obesity Prevention (2022)
        </a>
        {' · '}
        <a href="https://news.liverpool.ac.uk/2019/01/03/research-reveals-overweight-dogs-may-live-shorter-lives/" target="_blank" rel="noopener noreferrer">
          Université de Liverpool (2019)
        </a>
      </p>
    </section>
  )
}
