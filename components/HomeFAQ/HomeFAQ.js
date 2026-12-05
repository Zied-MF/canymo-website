import StructuredData from '@/components/StructuredData/StructuredData'
import styles from './HomeFAQ.module.css'

export const HOME_FAQ = [
  {
    q: 'Canymo remplace-t-il mon vétérinaire ?',
    a: "Non. Canymo t'aide au quotidien (ration, sorties, suivi du poids) en complément du suivi de ton vétérinaire, qui reste la référence pour fixer le poids cible et écarter une cause médicale.",
  },
  {
    q: 'Est-ce gratuit ?',
    a: 'Oui pour commencer : le plan Free inclut le profil d\'un chien, un plan de base de 7 jours, la checklist journalière et un calcul de ration simplifié. Le plan Pro (5,99 €/mois ou 49 €/an) débloque le plan personnalisé illimité, les ajustements automatiques et la météo intégrée.',
  },
  {
    q: 'Combien de temps faut-il pour que mon chien maigrisse ?',
    a: 'Une perte de poids saine représente environ 1 à 2 % du poids du chien par semaine. Pour un chien nettement en surpoids, il faut souvent plusieurs mois.',
  },
  {
    q: 'Canymo fonctionne-t-il pour toutes les races ?',
    a: "Oui : Canymo prend en charge toutes les races, y compris les croisés. Le programme tient compte de la race, de l'âge, du poids et du niveau d'activité de ton chien.",
  },
  {
    q: 'Faut-il télécharger une application ?',
    a: "Non : Canymo est une app web. Tu l'ouvres sur app.canymo.com depuis le navigateur de ton téléphone ou de ton ordinateur, et tu peux l'installer sur l'écran d'accueil de ton téléphone pour l'utiliser comme une application.",
  },
]

/**
 * Native <details>/<summary> accordion: answers are always in the HTML
 * (good for SEO), and it works without any JavaScript.
 */
export default function HomeFAQ() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQ.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return (
    <section className={styles.section}>
      <StructuredData data={schema} />
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="eyebrow">FAQ</span>
          <h2 className={`display ${styles.title}`}>
            Questions fréquentes <em>sur l'app Canymo</em>
          </h2>
        </div>

        <div className={styles.list}>
          {HOME_FAQ.map(({ q, a }, i) => (
            <details key={q} className={styles.item} open={i === 0}>
              <summary className={styles.question}>
                <span>{q}</span>
                <span className={styles.chevron} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                </span>
              </summary>
              <p className={styles.answer}>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
