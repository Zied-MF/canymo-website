import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import { RACES, RACES_UPDATED } from '@/data/races'
import { isoToFrenchDate } from '@/lib/blogHubs'
import { RACES_PATH, RACE_FILTERS, SIZE_LABELS, fmtNum, measureLabel, racePath, weightText } from '@/lib/races'
import RacesFilter from './RacesFilter'
import styles from './races.module.css'

const BASE_URL = 'https://www.canymo.com'
const URL = `${BASE_URL}${RACES_PATH}`
const TITLE = 'Races de chiens : poids, caractère et santé par race'
const DESCRIPTION = 'Fiches races de chiens : poids idéal du mâle et de la femelle, espérance de vie, besoins d’exercice, maladies fréquentes et ration calculée. Petits et grands chiens, chiens de chasse, de berger et de garde.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'website', title: TITLE, description: DESCRIPTION, url: URL },
}

function lifeShort(r) {
  const l = r.lifespan
  if (!l) return null
  return l.measure === 'categorie' ? l.label : `${fmtNum(l.value)} ans`
}

function list(names) {
  if (names.length < 2) return names.join('')
  return `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}`
}

export default function RacesHubPage() {
  const races = [...RACES].sort((a, b) => a.name.localeCompare(b.name, 'fr'))
  const filters = RACE_FILTERS.map((f) => ({
    key: f.key,
    label: f.label,
    keys: races.filter(f.test).map((r) => r.slug),
  }))
  const cards = races.map((r) => ({
    slug: r.slug,
    href: racePath(r),
    name: r.name,
    tag: SIZE_LABELS[r.size],
    facts: [`Mâle : ${weightText(r, 'male')}`, lifeShort(r) && `Espérance de vie : ${lifeShort(r)}`].filter(Boolean).join(' · '),
  }))

  // Questions fréquentes calculées à partir des données des fiches
  const medians = races.filter((r) => r.lifespan && r.lifespan.measure === 'mediane')
  const longest = [...medians].sort((a, b) => b.lifespan.value - a.lifespan.value)[0]
  const shortest = [...medians].sort((a, b) => a.lifespan.value - b.lifespan.value)[0]
  const active = races.filter((r) => r.exercise?.level === 'elevee')
  const small = races.filter((r) => r.size === 'petit')
  const large = races.filter((r) => r.size === 'grand' || r.size === 'geant')
  const faq = [
    {
      question: 'Quelle race de chien vit le plus longtemps ?',
      answer: `Parmi les races présentées ici dont l’âge médian au décès est publié, le ${longest.lower} a le plus élevé : ${fmtNum(longest.lifespan.value)} ans${longest.lifespan.variety ? ` (${longest.lifespan.variety})` : ''} selon ${longest.lifespan.source}. Le plus bas est celui du ${shortest.lower} : ${fmtNum(shortest.lifespan.value)} ans (${shortest.lifespan.source}). En règle générale, les grandes races vivent moins longtemps que les petites.`,
    },
    {
      question: 'Quels chiens ont besoin de le plus d’exercice ?',
      answer: `Le Royal Kennel Club recommande plus de 2 heures d’exercice par jour pour ${active.length} des races présentées ici : ${list(active.map((r) => r.lower))}.`,
    },
    {
      question: 'Quels sont les petits chiens et les grands chiens de cette liste ?',
      answer: `Petite taille (moins de 10 kg environ) : ${list(small.map((r) => r.lower))}. Grande taille (plus de 25 kg environ) : ${list(large.map((r) => r.lower))}.`,
    },
    {
      question: 'D’où viennent les chiffres des fiches races ?',
      answer: 'Le poids et la taille viennent des standards officiels de la race (FCI, American Kennel Club ou Royal Kennel Club), l’espérance de vie d’études vétérinaires publiées, les besoins d’exercice du Royal Kennel Club et les maladies fréquentes d’études vétérinaires ou des programmes de santé des clubs. Chaque fiche cite ses sources, et une race sans données fiables n’a pas de fiche.',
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
    dateModified: RACES_UPDATED,
    isPartOf: { '@type': 'WebSite', name: 'Canymo', url: BASE_URL },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Fiches races de chiens',
      numberOfItems: races.length,
      itemListElement: races.map((r, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE_URL}${racePath(r)}`,
        name: r.name,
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
        { label: 'Races de chiens', href: RACES_PATH },
      ]} />

      <PageHero
        eyebrow="Fiches races"
        title="Chaque race,"
        accent="en chiffres sourcés."
        h1="Races de chiens : poids, caractère et santé, race par race"
        subtitle={`${races.length} fiches pour connaître le poids idéal, l’espérance de vie, les besoins d’exercice et les maladies fréquentes de ton chien.`}
        size="compact"
      />

      <section className={styles.answerSection}>
        <div className={styles.narrow}>
          <div className={styles.intro}>
            <p>
              Chaque fiche réunit ce qu’il faut savoir pour bien nourrir et entretenir un chien de la race : le poids idéal du mâle et de la femelle, la taille au garrot, l’espérance de vie mesurée par les études vétérinaires, le temps d’exercice conseillé et les maladies auxquelles la race est prédisposée. Tu y trouves aussi une ration type de croquettes, calculée avec la formule de notre{' '}
              <Link href="/calculateur-ration-chien">calculateur de ration</Link>.
            </p>
            <p>
              Utilise les filtres pour comparer les petits et les grands chiens, les chiens de chasse, de berger ou de garde. Le tableau plus bas compare le poids et l’espérance de vie de toutes les races ; pour d’autres races, consulte notre{' '}
              <Link href="/blog/poids-ideal-chien-race-tableau-complet">tableau du poids idéal par race</Link> et les articles de la{' '}
              <Link href="/blog/categorie/race">rubrique races du blog</Link>.
            </p>
          </div>
          <p className={styles.meta}>
            {races.length} fiches · Mis à jour le {isoToFrenchDate(RACES_UPDATED)} · Par l’équipe Canymo
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="toutes-les-races">
        <div className={styles.container}>
          <h2 id="toutes-les-races" className={`display ${styles.sectionTitle}`}>Toutes les <em>fiches races</em></h2>
          <RacesFilter races={cards} filters={filters} />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="tableau">
        <div className={`${styles.container} ${styles.prose}`}>
          <h2 id="tableau" className={`display ${styles.sectionTitle}`}>Poids et espérance de vie <em>par race</em></h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Race</th>
                  <th scope="col">Poids du mâle</th>
                  <th scope="col">Poids de la femelle</th>
                  <th scope="col">Espérance de vie</th>
                  <th scope="col">Exercice par jour</th>
                </tr>
              </thead>
              <tbody>
                {races.map((r) => (
                  <tr key={r.slug}>
                    <td><Link href={racePath(r)}>{r.name}</Link></td>
                    <td>{weightText(r, 'male')}</td>
                    <td>{weightText(r, 'female')}</td>
                    <td>
                      {lifeShort(r) || '—'}
                      {r.lifespan && r.lifespan.measure !== 'categorie' && <><br /><small>{measureLabel(r.lifespan.measure)}{r.lifespan.variety ? ` (${r.lifespan.variety})` : ''}</small></>}
                    </td>
                    <td>{r.exercise ? r.exercise.label.replace(' par jour', '') : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            Sources détaillées sur chaque fiche : standards FCI, American Kennel Club et Royal Kennel Club pour le poids et l’exercice, études vétérinaires publiées pour l’espérance de vie (au Royaume-Uni pour la plupart). « Plus de 10 ans » : catégorie du Royal Kennel Club, faute d’étude publiée pour la race.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="faq">Questions fréquentes sur les races de chiens</h2>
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
            <h2>Calcule la ration <em>de ton chien.</em></h2>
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
