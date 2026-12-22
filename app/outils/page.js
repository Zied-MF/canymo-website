import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import { OUTILS, OUTILS_PATH, OUTILS_UPDATED } from '@/lib/outils'
import styles from './outils.module.css'

const BASE_URL = 'https://www.canymo.com'
const URL = `${BASE_URL}${OUTILS_PATH}`
const TITLE = 'Outils pour chien : calculateurs gratuits d’âge, de poids et de ration'
const DESCRIPTION = 'Les calculateurs gratuits de Canymo : âge du chien en âge humain, poids adulte du chiot et ration de croquettes. Méthodes expliquées et sources vétérinaires.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'website', title: TITLE, description: DESCRIPTION, url: URL },
}

export default function OutilsHubPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': URL,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'fr-FR',
    dateModified: OUTILS_UPDATED,
    isPartOf: { '@type': 'WebSite', name: 'Canymo', url: BASE_URL },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Outils pour chien',
      numberOfItems: OUTILS.length,
      itemListElement: OUTILS.map((o, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE_URL}${o.href}`,
        name: o.name,
      })),
    },
  }

  return (
    <>
      <StructuredData data={collectionSchema} />
      <div style={{ paddingTop: 80, background: 'var(--cream)' }}>
        <Breadcrumb items={[{ label: 'Accueil', href: '/' }, { label: 'Outils', href: OUTILS_PATH }]} />
        <PageHero
          eyebrow="Calculateurs gratuits"
          title="Les bons chiffres,"
          accent="pour ton chien."
          h1="Outils pour chien : âge, poids adulte du chiot et ration"
          subtitle="Trois calculateurs gratuits, sans inscription, pour convertir l’âge de ton chien en âge humain, estimer le poids adulte de ton chiot et calculer sa ration de croquettes. Chaque outil explique sa méthode et cite ses sources."
          size="compact"
        />
      </div>

      <section className={styles.section}>
        <div className={styles.container}>
          <ul className={styles.hubCards}>
            {OUTILS.map((o) => (
              <li key={o.slug}>
                <Link href={o.href} className={styles.hubCard}>
                  <span className={styles.hubTag}>{o.tag}</span>
                  <span className={styles.hubName}>{o.name}</span>
                  <span className={styles.hubFacts}>{o.facts}</span>
                  <span className={styles.hubCta}>Ouvrir l’outil <ArrowIcon size={14} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.content}`}>
        <div className={styles.narrow}>
          <h2>Des calculs expliqués et sourcés</h2>
          <p>
            Chaque outil repose sur une méthode publiée : l’horloge épigénétique de 2020 et le tableau de l’AVMA pour
            l’âge, les courbes de croissance du Journal of Nutrition pour le poids adulte du chiot, et le besoin
            énergétique au repos pour la ration. La méthode, ses limites et les sources sont détaillées sur chaque page.
          </p>
          <p>
            Ces outils donnent des repères, pas un diagnostic : pour un chiot, un chien âgé ou un chien malade, l’avis
            de ton vétérinaire reste indispensable. Pour aller plus loin, consulte nos{' '}
            <Link href="/races">fiches races</Link>, la liste des{' '}
            <Link href="/aliments">aliments autorisés ou toxiques</Link> et nos guides de{' '}
            <Link href="/blog/categorie/sante">santé du chien</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
