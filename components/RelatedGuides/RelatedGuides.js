import Link from 'next/link'
import { articles } from '@/data/articles/index'
import { frenchTypo } from '@/lib/frenchTypography'
import { ArrowIcon } from '@/components/Icons/Icons'
import styles from '@/app/comparateur/comparateur.module.css'

// Bloc « Nos guides pour aller plus loin » des comparateurs : liens vers des articles du blog.
// Un slug absent de data/articles est ignoré, ce qui évite tout lien cassé.
export default function RelatedGuides({ slugs }) {
  const list = [...new Set(slugs)].map((slug) => articles.find((a) => a.slug === slug)).filter(Boolean)
  if (list.length === 0) return null
  return (
    <section className={styles.section} aria-labelledby="guides">
      <div className={styles.container}>
        <h2 id="guides" className={`display ${styles.sectionTitle}`}>Nos guides <em>pour aller plus loin</em></h2>
        <ul className={styles.cards}>
          {list.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`} className={styles.card}>
                <span className={styles.cardTag}>Guide</span>
                <span className={`${styles.cardName} ${styles.cardNameSm}`}>{frenchTypo(a.title)}</span>
                <span className={styles.cardCta}>Lire le guide <ArrowIcon size={14} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
