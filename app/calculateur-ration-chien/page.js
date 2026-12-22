import Link from 'next/link'
import StructuredData from '@/components/StructuredData/StructuredData'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import PageHero from '@/components/PageHero/PageHero'
import RationCalculator from './RationCalculator'
import styles from './page.module.css'

const PATH = '/calculateur-ration-chien'

export const metadata = {
  title: 'Calculateur de ration pour chien : croquettes par jour',
  description:
    'Calcule gratuitement la ration de croquettes de ton chien selon son poids, son objectif et son activité. Méthode vétérinaire, résultat immédiat.',
  alternates: { canonical: `https://www.canymo.com${PATH}` },
  openGraph: {
    title: 'Calculateur de ration pour chien : combien de croquettes par jour ?',
    description: 'Ration de croquettes calculée selon le poids, l’objectif et l’activité de ton chien. Gratuit, sans inscription.',
    url: `https://www.canymo.com${PATH}`,
  },
}

const faqs = [
  {
    q: 'Combien de croquettes donner à mon chien par jour ?',
    a: 'Cela dépend de son poids, de son objectif (perte, maintien ou prise de poids), de sa stérilisation, de son activité et de l’énergie de ses croquettes. À titre d’exemple, un chien stérilisé de 20 kg, moyennement actif, nourri avec des croquettes à 360 kcal pour 100 g, a besoin d’environ 290 g par jour pour maintenir son poids, s’il ne reçoit pas de friandises. Le calculateur ci-dessus fait le calcul pour ton chien.',
  },
  {
    q: 'Faut-il calculer la ration sur le poids actuel ou le poids idéal ?',
    a: 'Pour faire maigrir un chien, la ration se calcule toujours sur son poids idéal, pas sur son poids actuel. Calculer sur le poids actuel reviendrait à nourrir le surpoids. Pour un chien à son poids, on utilise son poids actuel.',
  },
  {
    q: 'Pourquoi le résultat est différent du tableau sur le sac de croquettes ?',
    a: 'Le tableau du sac donne une moyenne pour un chien adulte « standard », souvent assez actif et non stérilisé. Il surestime en général les besoins d’un chien stérilisé, d’appartement ou en surpoids. Le calculateur tient compte de ces différences.',
  },
  {
    q: 'À quelle fréquence faut-il ajuster la ration ?',
    a: 'Pèse ton chien toutes les deux semaines. Pendant un régime, il doit perdre 1 à 2 % de son poids par semaine. S’il perd moins, baisse la ration d’environ 10 % ; s’il perd plus, remonte-la un peu. Une fois le poids idéal atteint, repasse à une ration d’entretien.',
  },
  {
    q: 'Faut-il tenir compte de la race du chien ?',
    a: 'Pas directement : la ration dépend du poids, de l’activité et de la stérilisation, pas de la race. La race sert surtout à estimer le poids idéal, car chaque race a sa fourchette (9 à 11 kg pour un beagle, 25 à 36 kg pour un labrador). Pour un croisé, demande le poids idéal à ton vétérinaire.',
  },
  {
    q: 'Le calculateur convient-il à un chiot ?',
    a: 'Non. Les chiots, les femelles gestantes ou allaitantes et les chiens malades ont des besoins très différents. Pour eux, demande une ration personnalisée à ton vétérinaire.',
  },
]

export default function CalculateurRationPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Calculateur de ration pour chien',
    url: `https://www.canymo.com${PATH}`,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Web',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    publisher: { '@type': 'Organization', name: 'Canymo', url: 'https://www.canymo.com' },
  }

  return (
    <>
      <StructuredData data={faqSchema} />
      <StructuredData data={appSchema} />
      <div style={{ paddingTop: 80, background: 'var(--cream)' }}>
        <Breadcrumb items={[{ label: 'Accueil', href: '/' }, { label: 'Outils', href: '/outils' }, { label: 'Calculateur de ration', href: PATH }]} />
        <PageHero
          eyebrow="Calculateur gratuit"
          title="La bonne ration,"
          accent="en 30 secondes."
          h1="Calculateur de ration pour chien : combien de croquettes par jour ?"
          subtitle="Indique le poids de ton chien, son objectif et son niveau d’activité : tu obtiens sa ration journalière en grammes, calculée avec la méthode utilisée par les vétérinaires."
          size="compact"
        />
      </div>

      <section className={styles.section}>
        <div className={styles.container}>
          <RationCalculator />
        </div>
      </section>

      <section className={`${styles.section} ${styles.content}`}>
        <div className={styles.narrow}>
          <h2>Comment le calcul fonctionne</h2>
          <p>
            Le point de départ est le <strong>besoin énergétique au repos</strong> (RER), c’est-à-dire les calories
            qu’un chien dépense sans bouger : <strong>RER = 70 × poids (kg)<sup>0,75</sup></strong>. On le multiplie
            ensuite par un facteur qui dépend de la stérilisation et de l’activité.
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr><th>Situation</th><th>Calories par jour</th></tr>
              </thead>
              <tbody>
                <tr><td>Perte de poids</td><td>1,0 × RER calculé sur le poids idéal</td></tr>
                <tr><td>Adulte stérilisé, activité faible</td><td>1,4 × RER</td></tr>
                <tr><td>Adulte stérilisé, activité normale</td><td>1,6 × RER</td></tr>
                <tr><td>Adulte non stérilisé, activité normale</td><td>1,8 × RER</td></tr>
                <tr><td>Chien très actif (course, canicross)</td><td>2,0 × RER</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Les calories sont enfin converties en grammes grâce à l’<strong>énergie métabolisable</strong> indiquée sur
            le sac de croquettes. C’est la donnée qui change le plus d’une marque à l’autre : 100 g de croquettes
            « light » peuvent apporter 300 kcal, contre plus de 400 kcal pour des croquettes riches.
          </p>

          <h2>Une ration qui doit évoluer</h2>
          <p>
            Le résultat est une ration de départ. Chaque chien réagit différemment : pèse-le toutes les deux semaines
            et ajuste. Pendant un régime, la perte saine se situe entre 1 et 2 % du poids par semaine. Pour aller plus
            loin, suis notre <Link href="/blog/faire-maigrir-son-chien-programme-8-semaines">programme pour faire maigrir son chien en 8 semaines</Link>,
            ou lis notre guide sur la <Link href="/blog/quantite-croquettes-chien-calculer-ration">quantité de croquettes pour chien</Link>.
          </p>
          <p>
            Les friandises comptent aussi : elles ne doivent pas dépasser 10 % des calories de la journée. Notre article
            sur les <Link href="/blog/friandises-pour-chien-lesquelles-choisir-sans-culpabiliser">friandises pour chien</Link> t’aide
            à choisir les moins caloriques.
          </p>

          <h2>Les limites du calculateur</h2>
          <p>
            Ce calcul s’adresse aux chiens adultes en bonne santé. Il ne convient pas aux chiots, aux femelles gestantes
            ou allaitantes, ni aux chiens malades ou sous régime vétérinaire. Si ton chien est en fort surpoids ou si tu
            ne sais pas pourquoi il a grossi, consulte ton vétérinaire avant de commencer un régime : il vérifiera
            qu’aucune maladie n’en est la cause.
          </p>

          <h2>Questions fréquentes</h2>
          <div className={styles.faq}>
            {faqs.map((f) => (
              <details key={f.q} className={styles.faqItem}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
