import Link from 'next/link'
import { ArrowIcon, HeartIcon, PawIcon } from '@/components/Icons/Icons'
import { CATEGORY_HUBS, hubPath } from '@/data/categories'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.statement}>
          <p className={styles.statementText}>
            Ton chien mérite <em>d'être au top.</em>
          </p>
          <a href="https://app.canymo.com" className="btn btn--gold btn--arrow">
            <span>Essayer gratuitement</span>
            <span className="btn__arrow"><ArrowIcon size={18} /></span>
          </a>
        </div>

        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logo}>
              <span className={styles.logoMark}><PawIcon size={16} strokeWidth={2} /></span>
              Canymo
            </span>
            <p>L'app de santé pensée pour ton chien : nutrition, exercice et suivi sur-mesure.</p>
          </div>

          <div className={styles.cols}>
            <div className={styles.col}>
              <span className={styles.colTitle}>Produit</span>
              <Link href="/comment-ca-marche">Comment ça marche</Link>
              <Link href="/calculateur-ration-chien">Calculateur de ration</Link>
              <Link href="/outils/age-chien-age-humain">Âge du chien en âge humain</Link>
              <Link href="/outils/poids-adulte-chiot">Poids adulte du chiot</Link>
              <Link href="/faq">FAQ</Link>
            </div>
            <div className={styles.col}>
              <span className={styles.colTitle}>Le blog</span>
              {CATEGORY_HUBS.map((hub) => (
                <Link key={hub.slug} href={hubPath(hub)}>{hub.menuLabel}</Link>
              ))}
            </div>
            <div className={styles.col}>
              <span className={styles.colTitle}>Ressources</span>
              <Link href="/blog">Blog</Link>
              <Link href="/races">Races de chiens</Link>
              <Link href="/aliments">Aliments autorisés ou toxiques</Link>
              <Link href="/comparateur/croquettes-chien">Comparateur de croquettes</Link>
              <Link href="/comparateur/harnais-chien">Comparateur de harnais</Link>
              <Link href="/outils">Outils pour chien</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className={styles.col}>
              <span className={styles.colTitle}>Légal</span>
              <Link href="/mentions-legales">Mentions légales</Link>
              <Link href="/cgu">CGU</Link>
              <Link href="/confidentialite">Politique de confidentialité</Link>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2026 Canymo. Tous droits réservés.</span>
          <span className={styles.made}>
            Fait avec <HeartIcon size={14} className={styles.heart} /> pour les chiens de France
          </span>
        </div>
      </div>
    </footer>
  )
}
