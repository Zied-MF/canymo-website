import styles from '../cgu/page.module.css'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'

export const metadata = {
  title: 'Contact | Canymo',
  description: "Contactez l'équipe Canymo pour toute question sur l'application",
  alternates: {
    canonical: 'https://www.canymo.com/contact',
  },
}

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <Breadcrumb items={[{ label: 'Accueil', href: '/' }, { label: 'Contact', href: '/contact' }]} />
      <div className={styles.container}>
        <h1 className={styles.h1}>Contactez-nous</h1>
        <p className={styles.updated}>Une question, une suggestion ou besoin d'aide ? N'hésitez pas à nous écrire.</p>

        <h2 className={styles.h2}>Par email</h2>
        <p className={styles.p}>Nous répondons généralement sous 24 à 48 heures.</p>
        <div style={{ marginTop: 16 }}>
          <a href="mailto:contact@canymo.com" className="btn btn--primary btn--arrow">
            <span>contact@canymo.com</span>
            <span className="btn__arrow">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </a>
        </div>

        <h2 className={styles.h2}>À propos de Canymo</h2>
        <p className={styles.p}>Canymo est une application de coaching bien-être pour chiens, créée avec passion en France.</p>
        <ul className={styles.list}>
          <li>Éditeur : Zied Fekih, auto-entrepreneur</li>
          <li>Châtillon, France</li>
        </ul>
      </div>
    </div>
  )
}
