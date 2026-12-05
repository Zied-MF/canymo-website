import Link from 'next/link'
import Image from 'next/image'
import { articles } from '@/data/articles/index'
import { getArticleImage } from '@/data/articleImages'
import { CATEGORY_COLORS } from '@/data/categories'
import { ArrowIcon } from '@/components/Icons/Icons'
import styles from './HomeGuides.module.css'

const GUIDE_SLUGS = [
  'poids-ideal-chien-race-tableau-complet',
  'comment-savoir-si-mon-chien-est-en-surpoids-test-visuel',
  'faire-maigrir-son-chien-programme-8-semaines',
  'aliments-toxiques-chien-liste-complete',
]

export default function HomeGuides() {
  const guides = GUIDE_SLUGS.map((slug) => articles.find((a) => a.slug === slug)).filter(Boolean)

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="eyebrow">Le blog Canymo</span>
          <h2 className={`display ${styles.title}`}>
            Nos guides pour un chien <em>au bon poids</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {guides.map((a) => {
            const image = getArticleImage(a.slug)
            const color = CATEGORY_COLORS[a.category] || a.color
            return (
              <Link key={a.slug} href={`/blog/${a.slug}`} className={styles.card}>
                <div className={styles.media} style={{ background: color }}>
                  {image && (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      quality={55}
                      sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1100px) 50vw, 280px"
                      className={styles.photo}
                      style={{ objectPosition: image.position }}
                    />
                  )}
                </div>
                <div className={styles.body}>
                  <h3 className={styles.cardTitle}>{a.title}</h3>
                  <span className={styles.cta}>
                    Lire le guide <ArrowIcon size={14} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        <div className={styles.more}>
          <Link href="/blog" className="btn btn--ghost btn--plain">Voir tous les articles</Link>
        </div>
      </div>
    </section>
  )
}
