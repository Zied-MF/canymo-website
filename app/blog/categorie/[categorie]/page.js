import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import CategoryNav from '@/components/CategoryNav/CategoryNav'
import { ArrowIcon } from '@/components/Icons/Icons'
import { CATEGORY_COLORS, getHubBySlug, hubPath } from '@/data/categories'
import { getActiveHubs, getHubArticles, isoToFrenchDate } from '@/lib/blogHubs'
import { frenchTypo } from '@/lib/frenchTypography'
import BlogClient from '../../BlogClient'
import styles from './page.module.css'

const BASE_URL = 'https://www.canymo.com'

// Seuls les hubs définis dans data/categories.js existent : toute autre URL renvoie une 404.
export const dynamicParams = false

export function generateStaticParams() {
  return getActiveHubs().map((hub) => ({ categorie: hub.slug }))
}

export async function generateMetadata({ params }) {
  const { categorie } = await params
  const hub = getHubBySlug(categorie)
  if (!hub) return {}
  const url = `${BASE_URL}${hubPath(hub)}`
  return {
    title: frenchTypo(hub.seoTitle),
    description: hub.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title: frenchTypo(hub.seoTitle),
      description: hub.description,
      url,
    },
  }
}

export default async function CategoryHubPage({ params }) {
  const { categorie } = await params
  const hub = getHubBySlug(categorie)
  if (!hub) notFound()

  const { all, featured, lastModified } = getHubArticles(hub)
  if (all.length === 0) notFound()

  const url = `${BASE_URL}${hubPath(hub)}`
  const color = CATEGORY_COLORS[hub.category]
  const showFullList = all.length > featured.length
  const otherHubs = getActiveHubs().filter((h) => h.slug !== hub.slug)

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url,
    url,
    name: hub.h1,
    description: hub.description,
    inLanguage: 'fr-FR',
    ...(lastModified && { dateModified: lastModified }),
    isPartOf: { '@type': 'WebSite', name: 'Canymo', url: BASE_URL },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    mainEntity: {
      '@type': 'ItemList',
      name: `Articles ${hub.label}`,
      numberOfItems: all.length,
      itemListElement: all.map((a, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE_URL}/blog/${a.slug}`,
        name: a.title,
      })),
    },
  }

  // Les cartes n'ont besoin que de ces champs (pas du HTML complet des articles)
  const toCard = ({ slug, title, excerpt, date, category, color: c }) => ({
    slug, title, excerpt, date, category, color: c,
  })

  return (
    <div className={styles.page}>
      <StructuredData data={collectionSchema} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: hub.label, href: hubPath(hub) },
      ]} />

      <PageHero
        eyebrow={hub.eyebrow}
        title={hub.slogan}
        accent={hub.accent}
        h1={frenchTypo(hub.h1)}
        subtitle={hub.lede}
        size="compact"
      />

      <section className={styles.introSection}>
        <div className={styles.introContainer}>
          <div className={styles.intro}>
            {hub.intro.map((html, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: html }} />
            ))}
          </div>
          <p className={styles.meta}>
            <span className={styles.metaDot} style={{ background: color }} aria-hidden="true" />
            {all.length} article{all.length > 1 ? 's' : ''}
            {lastModified && <> · Mis à jour le {isoToFrenchDate(lastModified)}</>}
            {' '}· Par l’équipe Canymo
          </p>
        </div>
      </section>

      <section className={styles.gridSection} aria-labelledby="articles-phares">
        <div className={styles.container}>
          <CategoryNav active={hub.slug} />
          <h2 id="articles-phares" className={`display ${styles.sectionTitle}`}>
            {showFullList ? <>Les articles <em>phares</em></> : <>Tous les articles <em>{hub.label.toLowerCase()}</em></>}
          </h2>
          <BlogClient articles={featured.map(toCard)} headingLevel={3} priorityFirst={false} />
        </div>
      </section>

      {showFullList && (
        <section className={styles.listSection} aria-labelledby="tous-les-articles">
          <div className={styles.listContainer}>
            <h2 id="tous-les-articles" className={`display ${styles.sectionTitle}`}>
              Tous les articles <em>{hub.label.toLowerCase()}</em>
            </h2>
            <ol className={styles.list}>
              {all.map((a) => (
                <li key={a.slug} className={styles.listItem}>
                  <Link href={`/blog/${a.slug}`} className={styles.listLink}>
                    <span className={styles.listDate}>{a.date}</span>
                    <span className={styles.listTitle}>{frenchTypo(a.title)}</span>
                    <span className={styles.listExcerpt}>{a.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {otherHubs.length > 0 && (
        <section className={styles.hubsSection} aria-labelledby="autres-themes">
          <div className={styles.container}>
            <h2 id="autres-themes" className={`display ${styles.sectionTitle}`}>
              Les autres <em>thèmes</em> du blog
            </h2>
            <ul className={styles.hubs}>
              {otherHubs.map((h) => (
                <li key={h.slug}>
                  <Link href={hubPath(h)} className={styles.hubCard}>
                    <span className={styles.hubDot} style={{ background: CATEGORY_COLORS[h.category] }} aria-hidden="true" />
                    <span className={styles.hubName}>{h.menuLabel}</span>
                    <span className={styles.hubDesc}>{h.description}</span>
                    <span className={styles.hubCta}>Voir les articles <ArrowIcon size={14} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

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
