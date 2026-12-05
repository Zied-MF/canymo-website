import styles from './PageHero.module.css'

/**
 * Shared page header in the homepage style (cream, animated gradient mesh,
 * gold eyebrow, Fraunces title with italic gold accent).
 * Pure CSS: no client JS, and the entrance animation is transform-only so it
 * never delays the Largest Contentful Paint.
 */
export default function PageHero({ eyebrow, title, accent, subtitle, children, size = 'default' }) {
  return (
    <section className={`${styles.hero} ${size === 'compact' ? styles.compact : ''}`}>
      <div className={styles.mesh} aria-hidden="true">
        <span className={styles.meshGold} />
        <span className={styles.meshGreen} />
      </div>
      <div className={styles.container}>
        {eyebrow && <span className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</span>}
        <h1 className={`display rise ${styles.title}`}>
          {title}
          {accent && (
            <>
              {' '}
              <em className={styles.accent}>{accent}</em>
            </>
          )}
        </h1>
        {subtitle && <p className={`rise ${styles.subtitle}`}>{subtitle}</p>}
        {children && <div className={`rise ${styles.extra}`}>{children}</div>}
      </div>
    </section>
  )
}
