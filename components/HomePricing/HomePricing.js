import Link from 'next/link'
import { ArrowIcon } from '@/components/Icons/Icons'
import styles from './HomePricing.module.css'

// Prices mirror app/tarifs/page.js (Free 0 €, Pro 5,99 €/mois, Pro Annuel 49 €/an).
const PLANS = [
  { name: 'Free', price: '0 €', period: 'pour toujours' },
  { name: 'Pro', price: '5,99 €', period: 'par mois', highlight: true },
  { name: 'Pro Annuel', price: '49 €', period: 'par an' },
]

export default function HomePricing() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.text}>
            <span className={`eyebrow ${styles.eyebrow}`}>Tarifs</span>
            <h2 className={styles.title}>
              Gratuit pour commencer, <em>Pro à 5,99 €/mois</em>
            </h2>
            <p className={styles.desc}>
              Le plan Free suffit pour créer le profil de ton chien et tester un plan de base de 7 jours.
              Le Pro débloque le plan personnalisé illimité, les ajustements automatiques et la météo
              intégrée. Sans engagement.
            </p>
            <Link href="/tarifs" className="btn btn--gold btn--arrow">
              <span>Voir les tarifs</span>
              <span className="btn__arrow"><ArrowIcon size={18} /></span>
            </Link>
          </div>

          <ul className={styles.plans}>
            {PLANS.map((p) => (
              <li key={p.name} className={`${styles.plan} ${p.highlight ? styles.planHighlight : ''}`}>
                <span className={styles.planName}>{p.name}</span>
                <span className={styles.planPrice}>{p.price}</span>
                <span className={styles.planPeriod}>{p.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
