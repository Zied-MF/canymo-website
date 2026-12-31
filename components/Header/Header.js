'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { PawIcon } from '@/components/Icons/Icons'
import { CATEGORY_HUBS, hubPath } from '@/data/categories'
import { OUTILS } from '@/lib/outils'
import styles from './Header.module.css'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <>
      {menuOpen && (
        <div className={styles.overlay} onClick={close} />
      )}
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo} onClick={close}>
            <span className={styles.logoMark}><PawIcon size={16} strokeWidth={2} /></span>
            Canymo
          </Link>

          <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
            <Link href="/comment-ca-marche" onClick={close}>Comment ça marche</Link>
            <div className={styles.dropdown}>
              <Link href="/outils" onClick={close} className={styles.dropdownToggle}>
                Outils
                <svg className={styles.chevron} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </Link>
              <div className={styles.submenu}>
                {OUTILS.map((o) => (
                  <Link key={o.slug} href={o.href} onClick={close}>{o.name}</Link>
                ))}
              </div>
            </div>
            <div className={styles.dropdown}>
              <Link href="/blog" onClick={close} className={styles.dropdownToggle}>
                Blog
                <svg className={styles.chevron} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </Link>
              <div className={styles.submenu}>
                {CATEGORY_HUBS.map((hub) => (
                  <Link key={hub.slug} href={hubPath(hub)} onClick={close}>{hub.menuLabel}</Link>
                ))}
              </div>
            </div>
            <Link href="/races" onClick={close}>Races</Link>
            <Link href="/aliments" onClick={close}>Aliments</Link>
            <Link href="/comparateur/croquettes-chien" onClick={close}>Croquettes</Link>
            <Link href="/comparateur/harnais-chien" onClick={close}>Harnais</Link>
            <Link href="/faq" onClick={close}>FAQ</Link>
            <Link href="https://app.canymo.com" className={styles.ctaBtn} onClick={close}>Essayer</Link>
          </nav>

          <button
            className={`${styles.hamburger} ${menuOpen ? styles.active : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  )
}
