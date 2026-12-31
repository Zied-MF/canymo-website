import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import { ArrowIcon } from '@/components/Icons/Icons'
import { HARNAIS, HARNAIS_UPDATED } from '@/data/harnais'
import { isoToFrenchDate } from '@/lib/blogHubs'
import { merchantLink } from '@/lib/croquettes'
import {
  HARNAIS_PATH, TYPE_HINTS, TYPE_LABELS, attachLabel, fmtCm, getHarnaisBySlug, girthRange, harnaisName,
  harnaisPath, similarHarnais, yesNo, HARNAIS_GUIDES } from '@/lib/harnais'
import RelatedGuides from '@/components/RelatedGuides/RelatedGuides'
import { ModelSizeFinder } from '../HarnaisFinder'
import styles from '../../comparateur.module.css'
import fiche from '../../croquettes-chien/[slug]/fiche.module.css'

const BASE_URL = 'https://www.canymo.com'

export const dynamicParams = false

export function generateStaticParams() {
  return HARNAIS.map((h) => ({ slug: h.slug }))
}

function Src({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function description(h) {
  const r = girthRange(h)
  return `Harnais ${harnaisName(h)} : ${h.sizes.length} tailles de ${fmtCm(r.min)} à ${fmtCm(r.max)} cm de tour de poitrail, attache ${attachLabel(h).toLowerCase()}. Guide des tailles officiel et outil pour choisir la taille de ton chien.`
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const h = getHarnaisBySlug(slug)
  if (!h) return {}
  const url = `${BASE_URL}${harnaisPath(h)}`
  const title = `Harnais ${harnaisName(h)} : guide des tailles et caractéristiques`
  return {
    title,
    description: description(h),
    alternates: { canonical: url },
    openGraph: { type: 'article', title, description: description(h), url, modifiedTime: h.checked_at },
  }
}

function HarnessIcon() {
  return (
    <svg viewBox="0 0 120 100" fill="none" aria-hidden="true">
      <path d="M30 22c10 10 50 10 60 0" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <path d="M24 30c-6 18-4 40 8 54h56c12-14 14-36 8-54-12 10-60 10-72 0z" fill="currentColor" />
      <circle cx="60" cy="28" r="7" fill="none" stroke="#C9A84C" strokeWidth="4" />
      <path d="M36 58h48" stroke="#FFFAF4" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export default async function Page({ params }) {
  const { slug } = await params
  const h = getHarnaisBySlug(slug)
  if (!h) notFound()

  const url = `${BASE_URL}${harnaisPath(h)}`
  const name = harnaisName(h)
  const r = girthRange(h)
  const merchant = merchantLink(h)
  const amazon = Boolean(h.amazon_asin)
  const similar = similarHarnais(h)
  const hasNeck = h.sizes.some((s) => s.neck_min_cm != null)
  const hasWeight = h.sizes.some((s) => s.weight_min_kg != null || s.weight_max_kg != null)
  const front = Boolean(h.attach_points && h.attach_points.includes('poitrail'))

  const tags = [
    TYPE_LABELS[h.type],
    h.attach_points ? `Attache ${attachLabel(h).toLowerCase()}` : null,
    h.handle === true && 'Poignée',
    h.reflective === true && 'Réfléchissant',
    `${h.sizes.length} tailles`,
  ].filter(Boolean)

  const keys = [
    { label: 'Tour de poitrail', value: <>{fmtCm(r.min)}–{fmtCm(r.max)}<small> cm</small></>, cmp: 'toutes tailles confondues' },
    { label: 'Tailles', value: h.sizes.length, cmp: h.sizes.map((s) => s.label).join(', ') },
    { label: 'Attache', value: h.attach_points ? (h.attach_points.length > 1 ? '2 points' : attachLabel(h)) : '—', cmp: h.attach_points ? (h.attach_points.length > 1 ? attachLabel(h) : 'anneau de laisse') : 'non précisée par le fabricant' },
    { label: 'Réglages', value: h.adjust_points ?? '—', cmp: h.adjust_points ? 'points de réglage' : 'non précisé' },
  ]

  const faq = [
    {
      question: `Quelle taille de harnais ${name} choisir ?`,
      answer: `Mesure le tour de poitrail de ton chien au plus large de la cage thoracique, juste derrière les pattes avant, puis prends la taille qui le couvre : ${h.sizes.map((s) => `${s.label} de ${fmtCm(s.girth_min_cm)} à ${fmtCm(s.girth_max_cm)} cm`).join(', ')}, d’après ${h.brand}.${h.caveat && h.caveat.startsWith('Entre deux tailles') ? ` ${h.caveat}` : ''}`,
    },
    {
      question: `Le ${name} est-il un harnais anti-traction ?`,
      answer: h.type === 'anti-traction'
        ? `Oui, ${h.brand} le présente comme limitant la traction${front ? ', avec une attache de laisse au poitrail' : ''}.${h.attach_points ? '' : ' Le fabricant ne précise toutefois pas la position de l’anneau de laisse.'}`
        : front
          ? `${h.brand} ne le présente pas comme anti-traction, mais il a une attache au poitrail, utile avec un chien qui tire.`
          : `Non : ${h.brand} ne le présente pas comme anti-traction${h.attach_points ? ' et il n’a pas d’attache au poitrail' : ''}.`,
    },
  ]

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `Harnais ${name} : guide des tailles et caractéristiques`,
    description: description(h),
    author: { '@type': 'Organization', name: 'Canymo' },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    datePublished: HARNAIS_UPDATED,
    dateModified: h.checked_at,
    url,
    inLanguage: 'fr-FR',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  }

  const buyButton = (
    <a href={merchant.url} target="_blank" rel={merchant.rel} className={`btn ${amazon ? 'btn--gold' : 'btn--ghost'} btn--arrow ${fiche.btnReset}`}>
      <span>{merchant.label}</span>
      <span className="btn__arrow"><ArrowIcon size={18} /></span>
    </a>
  )

  return (
    <div className={`${styles.page} ${amazon ? fiche.withSticky : ''}`}>
      <StructuredData data={articleSchema} />
      <StructuredData data={faqSchema} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Comparateur de harnais', href: HARNAIS_PATH },
        { label: name, href: harnaisPath(h) },
      ]} />

      <section className={fiche.wrap}>
        <div className={fiche.head}>
          <div className={fiche.visual}>
            <HarnessIcon />
            <span className={fiche.visualTag}>{TYPE_LABELS[h.type]} · {fmtCm(r.min)} à {fmtCm(r.max)} cm</span>
            <span className={fiche.visualNote}>Illustration : Canymo n’a pas testé ce produit</span>
          </div>

          <div>
            <span className={fiche.brandLine}>{h.brand} · Harnais {TYPE_LABELS[h.type].toLowerCase()}</span>
            <h1 className={fiche.title}>
              Harnais {name}
              <span className={fiche.titleSub}>Guide des tailles et caractéristiques</span>
            </h1>

            <ul className={fiche.tags}>
              {tags.map((t, i) => <li key={t} className={i === 0 ? fiche.tagGold : ''}>{t}</li>)}
            </ul>

            <ul className={fiche.keys}>
              {keys.map((k) => (
                <li key={k.label} className={fiche.key}>
                  <span className={fiche.keyLabel}>{k.label}</span>
                  <span className={fiche.keyValue}>{k.value}</span>
                  <span className={fiche.keyCompare}>{k.cmp}</span>
                </li>
              ))}
            </ul>

            <div className={fiche.buyRow}>
              {buyButton}
              {merchant.affiliate && <span className={fiche.disclosure}>Lien affilié : Canymo peut toucher une commission, sans surcoût pour toi. Choisis la taille sur Amazon.</span>}
            </div>
            <p className={fiche.meta}>
              Données relevées le {isoToFrenchDate(h.checked_at)} sur le site {h.brand} · Par l’équipe Canymo
            </p>
          </div>
        </div>
      </section>

      <p className={fiche.answer}>
        Le harnais {name} est un harnais {TYPE_LABELS[h.type].toLowerCase()} ({TYPE_HINTS[h.type]}) proposé en {h.sizes.length} tailles, pour les chiens de {fmtCm(r.min)} à {fmtCm(r.max)} cm de tour de poitrail d’après {h.brand}. {h.attach_points ? `La laisse s’attache ${h.attach_points.length > 1 ? 'au dos ou au poitrail' : `au ${h.attach_points[0]}`}.` : 'Le fabricant ne précise pas la position de l’anneau de laisse.'}
      </p>

      <section className={styles.section} aria-labelledby="taille">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="taille">Quelle taille choisir pour ton chien ?</h2>
          <ModelSizeFinder name={name} sizes={h.sizes.map((s) => ({ label: s.label, min: s.girth_min_cm, max: s.girth_max_cm }))} />
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Taille</th>
                  <th scope="col">Tour de poitrail</th>
                  {hasNeck && <th scope="col">Tour de cou</th>}
                  {hasWeight && <th scope="col">Poids indicatif</th>}
                </tr>
              </thead>
              <tbody>
                {h.sizes.map((s) => (
                  <tr key={s.label}>
                    <td><strong>{s.label}</strong></td>
                    <td className={styles.num}>{fmtCm(s.girth_min_cm)} à {fmtCm(s.girth_max_cm)} cm</td>
                    {hasNeck && <td className={styles.num}>{s.neck_min_cm != null ? `${fmtCm(s.neck_min_cm)} à ${s.neck_max_cm != null ? fmtCm(s.neck_max_cm) : '?'} cm` : '—'}</td>}
                    {hasWeight && <td className={styles.num}>{s.weight_min_kg != null && s.weight_max_kg != null ? `${fmtCm(s.weight_min_kg)} à ${fmtCm(s.weight_max_kg)} kg` : s.weight_max_kg != null ? `jusqu’à ${fmtCm(s.weight_max_kg)} kg` : s.weight_min_kg != null ? `plus de ${fmtCm(s.weight_min_kg)} kg` : '—'}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            Guide des tailles publié par {h.brand} (<Src href={h.sizechart_url || h.source_url}>page du fabricant</Src>). {h.caveat || ''} Mesure le tour de poitrail au plus large de la cage thoracique, juste derrière les pattes avant : <Link href={HARNAIS_PATH}>comment mesurer ton chien</Link>.
          </p>
          <div className={fiche.buyRow}>{buyButton}</div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="caracteristiques">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="caracteristiques">Caractéristiques</h2>
          <ul>
            {h.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <tbody>
                <tr><td>Type</td><td><strong>{TYPE_LABELS[h.type]}</strong></td></tr>
                <tr><td>Attache de laisse</td><td><strong>{attachLabel(h)}</strong></td></tr>
                <tr><td>Poignée</td><td><strong>{yesNo(h.handle)}</strong></td></tr>
                <tr><td>Éléments réfléchissants</td><td><strong>{yesNo(h.reflective)}</strong></td></tr>
                <tr><td>Points de réglage</td><td><strong>{h.adjust_points ?? 'Non précisé'}</strong></td></tr>
                <tr><td>Matériaux</td><td>{h.materials}</td></tr>
              </tbody>
            </table>
          </div>
          <p className={styles.note}>« Non précisé » : l’information ne figure pas sur la page du fabricant.</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="proches">
        <div className={styles.container}>
          <h2 id="proches" className={`display ${styles.sectionTitle}`}>Harnais <em>comparables</em></h2>
          <ul className={styles.cards}>
            {similar.map((q) => {
              const qr = girthRange(q)
              return (
                <li key={q.slug}>
                  <Link href={harnaisPath(q)} className={styles.card}>
                    <span className={styles.cardTag}>{q.brand} · {TYPE_LABELS[q.type]}</span>
                    <span className={`${styles.cardName} ${styles.cardNameSm}`}>{harnaisName(q)}</span>
                    <span className={styles.cardFacts}>{q.sizes.length} tailles · {fmtCm(qr.min)} à {fmtCm(qr.max)} cm · attache {attachLabel(q).toLowerCase()}</span>
                    <span className={styles.cardCta}>Voir la fiche <ArrowIcon size={14} /></span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <p className={styles.count} style={{ marginTop: 24 }}>
            <Link href={HARNAIS_PATH} className={styles.link}>Comparer tous les harnais pour chien</Link>
          </p>
        </div>
      </section>

      <RelatedGuides slugs={HARNAIS_GUIDES} />

      <section className={styles.section} aria-labelledby="faq">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="faq">Questions fréquentes</h2>
          {faq.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="sources">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="sources">Sources</h2>
          <ul className={styles.sources}>
            <li><Src href={h.source_url}>{h.brand} – page produit {h.model}</Src> (consultée le {isoToFrenchDate(h.checked_at)})</li>
            {h.sizechart_url && h.sizechart_url !== h.source_url && <li><Src href={h.sizechart_url}>{h.brand} – guide des tailles</Src></li>}
          </ul>
          <p className={styles.note}>
            Canymo n’a pas testé ce harnais : cette fiche reprend les données publiées par le fabricant. {merchant.affiliate ? 'Le bouton Amazon est un lien affilié ; la commission éventuelle n’influence pas le comparateur.' : 'Aucune commission n’influence le comparateur.'}
          </p>
        </div>
      </section>

      {amazon && (
        <div className={fiche.stickyBar}>
          <span className={fiche.stickyName}>Harnais {name}</span>
          <a href={merchant.url} target="_blank" rel={merchant.rel} className={fiche.stickyBtn}>Voir sur Amazon</a>
        </div>
      )}
    </div>
  )
}
