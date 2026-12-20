import Link from 'next/link'
import Image from 'next/image'
import FadeUp from '@/components/FadeUp/FadeUp'
import { CATEGORY_COLORS } from '@/data/categories'
import { getArticleImage } from '@/data/articleImages'
import styles from './page.module.css'

// Grille de cartes d'articles (page /blog et hubs de catégorie).
// Les catégories sont désormais des liens vers les hubs (composant CategoryNav),
// et non plus un filtre en JavaScript invisible pour Google.
export default function BlogClient({ articles, headingLevel = 2, priorityFirst = true }) {
  const Title = headingLevel === 3 ? 'h3' : 'h2'
  return (
    <>
      {/* Grille */}
      <div className={styles.grid}>
        {articles.map((article, i) => {
          const color = CATEGORY_COLORS[article.category] || article.color
          const image = getArticleImage(article.slug)
          return (
            <FadeUp key={article.slug} delay={i * 80}>
              <Link href={`/blog/${article.slug}`} className={styles.card}>
                <div className={styles.cardImage} style={{ background: color }}>
                  {image ? (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1148px) 50vw, 540px"
                      quality={55}
                      priority={priorityFirst && i === 0}
                      fetchPriority={priorityFirst && i === 0 ? 'high' : undefined}
                      className={styles.cardPhoto}
                      style={{ objectPosition: image.position }}
                    />
                  ) : (
                    <div className={styles.cardEmoji}>🐾</div>
                  )}
                  {article.category && (
                    <span
                      className={`${styles.cardCategory} ${image ? styles.cardCategoryOnPhoto : ''}`}
                      style={image ? { background: color } : undefined}
                    >
                      {article.category}
                    </span>
                  )}
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.cardDate}>{article.date}</span>
                  <Title className={styles.cardTitle}>{article.title}</Title>
                  <p className={styles.cardExcerpt}>{article.excerpt}</p>
                  <span className={styles.cardCta}>Lire l'article →</span>
                </div>
              </Link>
            </FadeUp>
          )
        })}
      </div>

      {articles.length === 0 && (
        <p className={styles.empty}>Aucun article dans cette catégorie pour le moment.</p>
      )}
    </>
  )
}
