'use client'
import { useState } from 'react'
import FadeUp from '@/components/FadeUp/FadeUp'
import styles from './page.module.css'

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)
  return (
    <FadeUp delay={index * 60}>
      <div className={`${styles.item} ${open ? styles.itemOpen : ''}`}>
        <button className={styles.question} onClick={() => setOpen(!open)} aria-expanded={open}>
          <span>{faq.q}</span>
          <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </span>
        </button>
        <div className={styles.answer} aria-hidden={!open}>
          <p>{faq.a}</p>
        </div>
      </div>
    </FadeUp>
  )
}

export default function FAQClient({ faqs }) {
  return (
    <div className={styles.page}>
      <section className={styles.faqSection}>
        <div className={styles.container}>
          <div className={styles.faqList}>
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>

          <FadeUp delay={500}>
            <div className={styles.contact}>
              <span className={styles.contactIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.7A8 8 0 1 1 21 12z" /></svg>
              </span>
              <h3>Tu as une autre <em>question ?</em></h3>
              <p>Notre équipe répond généralement dans l'heure en journée.</p>
              <a href="/contact" className="btn btn--gold btn--arrow">
                <span>Nous contacter</span>
                <span className="btn__arrow">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  )
}
