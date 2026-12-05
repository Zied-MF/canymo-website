import Link from 'next/link'
import { articles } from '@/data/articles/index'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import styles from './not-found.module.css'

export const metadata = {
  title: 'Page introuvable',
  robots: { index: false, follow: true },
}

const GUIDE_SLUGS = [
  'poids-ideal-chien-race-tableau-complet',
  'comment-savoir-si-mon-chien-est-en-surpoids-test-visuel',
  'faire-maigrir-son-chien-programme-8-semaines',
  'aliments-toxiques-chien-liste-complete',
]

export default function NotFound() {
  const guides = GUIDE_SLUGS.map((slug) => articles.find((a) => a.slug === slug)).filter(Boolean)

  return (
    <div className={styles.page}>
      <PageHero
        eyebrow="Erreur 404"
        title="Oups, cette page"
        accent="n'existe pas"
        subtitle="Le lien est peut-être cassé, ou la page a été déplacée. Voici de quoi retrouver ton chemin."
      >
        <Link href="/" className="btn btn--primary btn--arrow">
          <span>Retour à l'accueil</span>
          <span className="btn__arrow"><ArrowIcon size={18} /></span>
        </Link>
        <Link href="/blog" className="btn btn--ghost btn--plain">Voir le blog</Link>
      </PageHero>

      <section className={styles.guides}>
        <div className={styles.container}>
          <h2 className={styles.title}>Nos guides les plus lus</h2>
          <ul className={styles.list}>
            {guides.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${a.slug}`} className={styles.link}>
                  <span>{a.title}</span>
                  <ArrowIcon size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
