import FadeUp from '@/components/FadeUp/FadeUp'
import { articles } from '@/data/articles/index'
import BlogClient from './BlogClient'
import CategoryNav from '@/components/CategoryNav/CategoryNav'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import styles from './page.module.css'

export const metadata = {
  title: 'Blog santé du chien : poids, nutrition, exercice',
  description: 'Conseils santé, nutrition et bien-être pour ton chien. Écrits par des passionnés.',
  alternates: {
    canonical: 'https://www.canymo.com/blog',
  },
}

export default function Blog() {
  const collectionPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Blog Canymo — Santé, nutrition et bien-être canin',
    description: 'Conseils santé, nutrition et bien-être pour ton chien. Écrits par des passionnés.',
    url: 'https://www.canymo.com/blog',
    publisher: { '@type': 'Organization', name: 'Canymo', url: 'https://www.canymo.com' },
    hasPart: articles.map(a => ({
      '@type': 'BlogPosting',
      headline: a.title,
      description: a.excerpt,
      url: `https://www.canymo.com/blog/${a.slug}`,
      author: { '@type': 'Organization', name: 'Canymo' },
    })),
  }

  return (
    <div className={styles.page}>
      <StructuredData data={collectionPageSchema} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Blog', href: '/blog' },
      ]} />
      <PageHero
        eyebrow="Le blog Canymo"
        title="Tout ce que tu dois savoir"
        accent="pour ton chien."
        h1="Blog santé du chien : poids, nutrition et exercice"
        subtitle="Des articles honnêtes et accessibles sur la santé, la nutrition et le bien-être canin. Sans jargon, sans bullshit."
      />

      <section className={styles.gridSection}>
        <div className={styles.container}>
          <CategoryNav active={null} />
          {/* Only send what the cards need (not the full article HTML) */}
          <BlogClient
            articles={articles.map(({ slug, title, excerpt, date, category, color }) => ({
              slug, title, excerpt, date, category, color,
            }))}
          />
        </div>
      </section>

      <section className={styles.newsletter}>
        <div className={styles.container}>
          <FadeUp>
            <div className={styles.newsletterCard}>
              <span className={styles.newsletterIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3.5 7l8.5 6 8.5-6" /></svg>
              </span>
              <h2>Reçois les nouveaux <em>articles</em></h2>
              <p>Un email par semaine. Pas de spam. Désabonnement en un clic.</p>
              <div className={styles.newsletterForm}>
                <input type="email" placeholder="ton@email.com" className={styles.input} aria-label="Ton adresse email" />
                <button className={styles.subBtn}>S'abonner</button>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  )
}
