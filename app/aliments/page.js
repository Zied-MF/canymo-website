import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import { ALIMENTS, ALIMENTS_GENERAL, ALIMENTS_UPDATED } from '@/data/aliments'
import { isoToFrenchDate } from '@/lib/blogHubs'
import {
  ALIMENTS_PATH, ALIMENT_FILTERS, FAMILY_LABELS, POISON_CENTERS, TOXIC_ARTICLE, VERDICTS, alimentPath,
  isAllowed, maxGrams,
} from '@/lib/aliments'
import RacesFilter from '../races/RacesFilter'
import styles from './aliments.module.css'

const BASE_URL = 'https://www.canymo.com'
const URL = `${BASE_URL}${ALIMENTS_PATH}`
const TITLE = 'Mon chien peut-il manger… ? Fruits et légumes autorisés ou toxiques'
const DESCRIPTION = 'Banane, fraise, melon, chocolat, raisin, avocat… : pour chaque aliment, le verdict, la quantité maximale selon le poids de ton chien, les parties à retirer et que faire s’il en a trop mangé. Sources vétérinaires.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'website', title: TITLE, description: DESCRIPTION, url: URL },
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function list(names) {
  if (names.length < 2) return names.join('')
  return `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}`
}

export default function AlimentsHubPage() {
  const aliments = [...ALIMENTS].sort((a, b) => a.name.localeCompare(b.name, 'fr'))
  const filters = ALIMENT_FILTERS.map((f) => ({ key: f.key, label: f.label, keys: aliments.filter(f.test).map((a) => a.slug) }))
  const cards = aliments.map((a) => ({
    slug: a.slug,
    href: alimentPath(a),
    name: a.name,
    tag: VERDICTS[a.verdict].label,
    tagColor: VERDICTS[a.verdict].color,
    facts: isAllowed(a)
      ? `${FAMILY_LABELS[a.family]} · ${a.kcal.value} kcal pour 100 g${a.partsToAvoid.length ? ` · sans ${a.partsToAvoid[0].part.split(' (')[0]}` : ''}`
      : `${FAMILY_LABELS[a.family]} · à ne pas donner`,
  }))
  const toxic = aliments.filter((a) => a.verdict === 'toxique' || a.verdict === 'non')
  const yes = aliments.filter((a) => a.verdict === 'oui')

  const faq = [
    {
      question: 'Quels fruits et légumes mon chien peut-il manger ?',
      answer: `Parmi les aliments de cette page, ${list(yes.map((a) => a.definite))} se donnent sans précaution particulière, en petits morceaux. ${cap(list(aliments.filter((a) => a.verdict === 'moderation').map((a) => a.definite)))} se donnent avec modération, souvent après avoir retiré la peau, le noyau, les pépins ou les parties vertes.`,
    },
    {
      question: 'Quels aliments sont dangereux pour le chien ?',
      answer: `Dans cette liste : ${list(toxic.map((a) => `${a.definite} (${VERDICTS[a.verdict].label.toLowerCase()})`))}. D’autres aliments courants le sont aussi, comme l’oignon, l’ail ou le xylitol : consulte notre liste complète des aliments toxiques pour le chien.`,
    },
    {
      question: 'Combien de fruits mon chien peut-il manger par jour ?',
      answer: 'Les friandises, fruits et légumes compris, ne doivent pas dépasser 10 % des calories de la journée (WSAVA, AAHA). Chaque fiche donne ce plafond en grammes selon le poids du chien. En pratique, commence par quelques petits morceaux : un excès donne vite des troubles digestifs.',
    },
    {
      question: 'Que faire si mon chien a mangé un aliment toxique ?',
      answer: `Appelle ton vétérinaire sans attendre et ne fais pas vomir ton chien toi-même. Note ce qu’il a avalé, combien et à quelle heure. Les centres antipoison vétérinaires répondent ${POISON_CENTERS[0].hours} : ${POISON_CENTERS.map((c) => `${c.short} au ${c.phone}`).join(', ')}.`,
    },
  ]

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': URL,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'fr-FR',
    dateModified: ALIMENTS_UPDATED,
    isPartOf: { '@type': 'WebSite', name: 'Canymo', url: BASE_URL },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Aliments : mon chien peut-il en manger ?',
      numberOfItems: aliments.length,
      itemListElement: aliments.map((a, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE_URL}${alimentPath(a)}`,
        name: `${a.name} : ${VERDICTS[a.verdict].label}`,
      })),
    },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }

  return (
    <div className={styles.page}>
      <StructuredData data={collectionSchema} />
      <StructuredData data={faqSchema} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Aliments', href: ALIMENTS_PATH },
      ]} />

      <PageHero
        eyebrow="Aliments"
        title="Il peut en manger,"
        accent="ou pas ?"
        h1="Mon chien peut-il manger… ? Les fruits et légumes, un par un"
        subtitle={`${aliments.length} aliments passés au crible : le verdict, la bonne quantité selon le poids de ton chien et que faire s’il en a trop mangé.`}
        size="compact"
      />

      <section className={styles.answerSection}>
        <div className={styles.narrow}>
          <div className={styles.intro}>
            <p>
              Ton chien te regarde manger une fraise, un morceau de pomme ou un carré de chocolat ? Chaque fiche te donne la réponse en tête, puis la quantité maximale par jour selon son poids, calculée avec la formule de notre{' '}
              <Link href="/calculateur-ration-chien">calculateur de ration</Link>, les parties à retirer (peau, noyau, pépins), les symptômes à surveiller et que faire s’il en a mangé.
            </p>
            <p>
              Les réponses viennent de sources vétérinaires : ASPCA, Merck Veterinary Manual, écoles vétérinaires et American Kennel Club. Pour les produits dangereux au-delà des fruits et légumes (oignon, ail, xylitol…), consulte notre{' '}
              <Link href={TOXIC_ARTICLE}>liste des aliments toxiques pour le chien</Link>.
            </p>
          </div>
          <p className={styles.meta}>
            {aliments.length} aliments · Mis à jour le {isoToFrenchDate(ALIMENTS_UPDATED)} · Par l’équipe Canymo
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="tous-les-aliments">
        <div className={styles.container}>
          <h2 id="tous-les-aliments" className={`display ${styles.sectionTitle}`}>Tous les <em>aliments</em></h2>
          <RacesFilter races={cards} filters={filters} ariaLabel="Filtrer les aliments" unit="aliment" cta="Voir la réponse" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="tableau">
        <div className={`${styles.container} ${styles.prose}`}>
          <h2 id="tableau" className={`display ${styles.sectionTitle}`}>Le tableau <em>récapitulatif</em></h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Aliment</th>
                  <th scope="col">Verdict</th>
                  <th scope="col">Plafond calorique, chien de 10 kg</th>
                  <th scope="col">Plafond calorique, chien de 30 kg</th>
                </tr>
              </thead>
              <tbody>
                {aliments.map((a) => (
                  <tr key={a.slug}>
                    <td><Link href={alimentPath(a)}>{a.name}</Link></td>
                    <td style={{ color: VERDICTS[a.verdict].color, fontWeight: 700 }}>{VERDICTS[a.verdict].label}</td>
                    <td>{isAllowed(a) ? `${maxGrams(a, 10)} g` : '—'}</td>
                    <td>{isAllowed(a) ? `${maxGrams(a, 30)} g` : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            Plafond = 10 % des calories de la journée d’un chien adulte stérilisé, d’activité normale (<a href={ALIMENTS_GENERAL.treatsRule[0].url} target="_blank" rel="noopener noreferrer">WSAVA</a>), toutes friandises comprises. Calories des aliments : USDA. Ce plafond ne tient compte que des calories : commence toujours par quelques morceaux.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="faq">Questions fréquentes sur l’alimentation du chien</h2>
          {faq.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.cta}>
            <span className={`eyebrow ${styles.ctaEyebrow}`}>Passe à l’action</span>
            <h2>Calcule sa ration <em>friandises comprises.</em></h2>
            <p>Indique son poids, son objectif et son activité : tu obtiens la quantité de croquettes à lui donner chaque jour. Gratuit, sans inscription.</p>
            <div className={styles.ctaButtons}>
              <Link href="/calculateur-ration-chien" className="btn btn--gold btn--arrow">
                <span>Calculer sa ration</span>
                <span className="btn__arrow"><ArrowIcon size={18} /></span>
              </Link>
              <a href="https://app.canymo.com" className="btn btn--ghost-light btn--plain">Essayer l’app</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
