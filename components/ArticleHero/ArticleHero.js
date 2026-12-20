'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './ArticleHero.module.css'

/**
 * Full-width photo header for blog articles.
 * The photo is the LCP element: rendered with next/image `priority`
 * (preloaded, AVIF/WebP, responsive). Falls back to the category colour
 * when an article has no photo.
 */
export default function ArticleHero({ title, date, excerpt, color, image, category, categoryHref, readingTime, updated }) {
  const titleRef = useRef(null)
  const [bannerVisible, setBannerVisible] = useState(false)

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setBannerVisible(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Sticky band — appears below the main header when the H1 is out of view */}
      <div className={`${styles.band} ${bannerVisible ? styles.bandVisible : ''}`}>
        <div className={styles.bandInner}>
          <span className={styles.bandTitle}>{title}</span>
        </div>
      </div>

      <header
        className={`${styles.hero} ${image ? styles.withImage : ''}`}
        style={image ? undefined : { background: color }}
      >
        {image && (
          <div className={styles.media}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              fetchPriority="high"
              loading="eager"
              sizes="100vw"
              quality={55}
              className={styles.mediaImg}
              style={{ objectPosition: image.position }}
            />
          </div>
        )}

        <div className={styles.heroContainer}>
          <Link href="/blog" className={styles.back}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
            Retour au blog
          </Link>

          <div className={styles.meta}>
            {category && (categoryHref ? (
              <Link href={categoryHref} className={styles.category} style={{ background: color }}>{category}</Link>
            ) : (
              <span className={styles.category} style={{ background: color }}>{category}</span>
            ))}
            <span className={styles.metaText}>{date}</span>
            {readingTime && (
              <>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.metaText}>{readingTime} min de lecture</span>
              </>
            )}
            {updated && (
              <>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.metaText}>Mis à jour le {updated}</span>
              </>
            )}
          </div>

          <h1 ref={titleRef} className={styles.title}>{title}</h1>
          <p className={styles.excerpt}>{excerpt}</p>
        </div>
      </header>
    </>
  )
}
