import FadeUp from '@/components/FadeUp/FadeUp'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import PageHero from '@/components/PageHero/PageHero'
import { PawIcon, SparkleIcon, ChartIcon, CheckIcon, ArrowIcon } from '@/components/Icons/Icons'
import styles from './page.module.css'

const STEP_ICONS = { '01': PawIcon, '02': SparkleIcon, '03': ChartIcon }

export const metadata = {
  title: "Comment fonctionne l'app Canymo",
  description: 'Découvrez comment Canymo crée un programme santé personnalisé pour votre chien en 3 étapes simples.',
  alternates: {
    canonical: 'https://www.canymo.com/comment-ca-marche',
  },
}

const steps = [
  {
    number: '01',
    title: 'Crée le profil de ton chien',
    duration: '2 minutes',
    details: [
      'Race et morphologie',
      'Âge et poids actuel',
      'Niveau d\'activité habituel',
      'Éventuelles allergies ou pathologies',
      'Objectif : maintien, perte de poids ou prise de masse musculaire',
    ],
    desc: 'On commence par mieux connaître ton chien. Pas de jargon technique, pas de questionnaire interminable — juste les infos essentielles pour créer un profil précis. En 2 minutes, Canymo a toutes les clés.',
  },
  {
    number: '02',
    title: 'Canymo génère un plan sur-mesure',
    duration: 'Instantané',
    details: [
      'Programme d\'exercice adapté à la race',
      'Rations journalières calculées au gramme',
      'Planning de promenades selon la météo locale',
      'Recommandations nutritionnelles personnalisées',
      'Alertes et conseils saisonniers',
    ],
    desc: 'Canymo combine la race, l\'âge, le poids, l\'activité et la stérilisation de ton chien pour calculer sa ration et son programme d\'exercice. Tu sais exactement combien lui donner et comment le faire bouger, jour après jour.',
  },
  {
    number: '03',
    title: 'Tu suis et ajustes la progression',
    duration: 'Au quotidien',
    details: [
      'Checklist journalière simple à cocher',
      'Pesée hebdomadaire avec graphique de progression',
      'Ajustements automatiques selon les résultats',
      'Rappels bienveillants (pas de spam !)',
      'Rapport mensuel sur la santé de ton chien',
    ],
    desc: 'Chaque semaine, tu vois les progrès. Chaque mois, un bilan complet. Si le poids ne bouge pas comme prévu, Canymo ajuste le plan automatiquement. Pas besoin de tout comprendre — tu n\'as qu\'à suivre les étapes du jour.',
  },
]

const faqs = [
  {
    q: 'Combien de temps avant de voir des résultats ?',
    a: 'Les premiers changements comportementaux (énergie, humeur) se voient souvent en 2 à 3 semaines. Les changements de poids significatifs se voient sur 4 à 8 semaines selon les objectifs.',
  },
  {
    q: 'Est-ce que ça remplace le véto ?',
    a: 'Absolument pas. Canymo est un complément, pas un substitut. Si ton chien a des problèmes de santé, consulte toujours ton vétérinaire. Canymo t\'aide à appliquer les recommandations au quotidien.',
  },
  {
    q: 'Et si j\'ai plusieurs chiens ?',
    a: 'Tu peux créer un profil par chien. Chacun a son propre plan, son propre suivi.',
  },
]

export default function CommentCaMarche() {
  return (
    <div className={styles.page}>
      <Breadcrumb items={[{ label: 'Accueil', href: '/' }, { label: 'Comment ça marche', href: '/comment-ca-marche' }]} />
      {/* Hero */}
      <PageHero
        eyebrow="Comment ça marche"
        title="3 étapes."
        accent="Un chien en pleine forme."
        h1="Comment fonctionne Canymo : le programme poids de ton chien en 3 étapes"
        subtitle="Canymo transforme des données complexes en actions simples du quotidien. Tu n'as pas besoin d'être expert — juste d'être là pour ton chien."
      />

      {/* Steps */}
      <section className={styles.steps}>
        <div className={styles.container}>
          {steps.map((step, i) => {
            const StepIcon = STEP_ICONS[step.number]
            return (
            <FadeUp key={step.number} delay={0}>
              <div className={`${styles.step} ${i % 2 === 1 ? styles.stepReverse : ''}`}>
                <div className={styles.stepVisual}>
                  <div className={styles.stepCard}>
                    <div className={styles.stepNum}>{step.number}</div>
                    <div className={styles.stepIcon}><StepIcon size={26} /></div>
                    <div className={styles.stepMeta}>
                      <span className={styles.stepDuration}>{step.duration}</span>
                    </div>
                    <ul className={styles.stepList}>
                      {step.details.map(d => (
                        <li key={d}>
                          <span className={styles.check}><CheckIcon size={12} strokeWidth={3} /></span> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className={styles.stepContent}>
                  <span className="eyebrow">Étape {step.number}</span>
                  <h2 className={styles.stepTitle}>{step.title}</h2>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            </FadeUp>
            )
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <div className={styles.container}>
          <FadeUp>
            <div className={styles.faqHeader}>
              <span className="eyebrow">FAQ</span>
              <h2 className={`display ${styles.faqTitle}`}>Questions <em>fréquentes</em></h2>
            </div>
          </FadeUp>
          <div className={styles.faqList}>
            {faqs.map((faq, i) => (
              <FadeUp key={i} delay={i * 100}>
                <div className={styles.faqItem}>
                  <h3 className={styles.faqQ}>{faq.q}</h3>
                  <p className={styles.faqA}>{faq.a}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <FadeUp>
            <div className={styles.ctaCard}>
              <h2 className={styles.ctaTitle}>Prêt à <em>commencer ?</em></h2>
              <p className={styles.ctaSub}>100 % gratuit, sans carte bancaire.</p>
              <div className={styles.ctaButtons}>
                <a href="https://app.canymo.com" className="btn btn--gold btn--arrow">
                  <span>Essayer gratuitement</span>
                  <span className="btn__arrow"><ArrowIcon size={18} /></span>
                </a>
                <a href="/calculateur-ration-chien" className="btn btn--ghost-light btn--plain">Calculer sa ration</a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  )
}
