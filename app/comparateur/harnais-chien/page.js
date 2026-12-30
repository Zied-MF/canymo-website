import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { HARNAIS, HARNAIS_UPDATED } from '@/data/harnais'
import { isoToFrenchDate } from '@/lib/blogHubs'
import {
  HARNAIS_PATH, TYPE_HINTS, TYPE_LABELS, attachLabel, fmtCm, girthRange, harnaisBrands, harnaisName,
  harnaisPath, harnaisRows, sortHarnais, yesNo,
} from '@/lib/harnais'
import HarnaisFinder from './HarnaisFinder'
import styles from '../comparateur.module.css'

const BASE_URL = 'https://www.canymo.com'
const URL = `${BASE_URL}${HARNAIS_PATH}`
const N = HARNAIS.length
const TITLE = `Harnais pour chien : comparatif de ${N} modèles et outil de taille`
const DESCRIPTION = `Compare ${N} harnais pour chien de ${harnaisBrands().length} marques : type, attache dos ou poitrail, poignée et guide des tailles officiel. Entre le tour de poitrail de ton chien pour voir la taille à choisir.`

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'website', title: TITLE, description: DESCRIPTION, url: URL },
}

function Src({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function HarnaisPage() {
  const list = sortHarnais(HARNAIS)
  const brands = harnaisBrands()
  const front = HARNAIS.filter((h) => h.attach_points && h.attach_points.includes('poitrail'))
  const antiPull = HARNAIS.filter((h) => h.type === 'anti-traction')
  const withHandle = HARNAIS.filter((h) => h.handle === true)
  const all = HARNAIS.map(girthRange)
  const minG = Math.min(...all.map((r) => r.min))
  const maxG = Math.max(...all.map((r) => r.max))
  const withWeight = HARNAIS.filter((h) => h.sizes.some((s) => s.weight_min_kg != null || s.weight_max_kg != null))

  const faq = [
    {
      question: 'Comment choisir la taille d’un harnais pour chien ?',
      answer: `Au tour de poitrail : mesure ton chien au plus large de la cage thoracique, juste derrière les pattes avant, puis compare avec le guide des tailles du fabricant. Les tailles ne sont pas les mêmes d’une marque à l’autre : un « M » couvre de 46 à 71 cm chez Kurgo et de 69 à 81 cm chez Ruffwear. L’outil de cette page fait la correspondance pour les ${N} modèles.`,
    },
    {
      question: 'Peut-on choisir un harnais d’après le poids du chien ?',
      answer: `Seulement à titre indicatif. Sur les ${N} modèles du comparateur, ${withWeight.length} seulement donnent des poids dans leur guide des tailles ; PetSafe les dit approximatifs et Rabbitgoo conseille de ne pas choisir la taille au poids. Deux chiens de même poids peuvent avoir un tour de poitrail très différent.`,
    },
    {
      question: 'Qu’est-ce qu’un harnais anti-traction ?',
      answer: `Un harnais dont l’anneau de laisse se trouve sur le poitrail : quand le chien tire, la laisse le fait pivoter vers toi au lieu de le laisser avancer. ${antiPull.length} modèles du comparateur sont présentés comme tels par leur fabricant. Un harnais aide à gérer un chien qui tire, mais l’apprentissage de la marche en laisse reste nécessaire.`,
    },
    {
      question: 'Quel harnais pour un chiot ?',
      answer: 'Un modèle avec plusieurs points de réglage, que tu ajustes au fil de sa croissance, et que tu remplaces quand il atteint la limite haute de sa taille. Reprends la mesure de son tour de poitrail chaque mois pendant sa croissance.',
    },
  ]

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': URL,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'fr-FR',
    dateModified: HARNAIS_UPDATED,
    isPartOf: { '@type': 'WebSite', name: 'Canymo', url: BASE_URL },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: N,
      itemListElement: list.map((h, i) => ({ '@type': 'ListItem', position: i + 1, url: `${BASE_URL}${harnaisPath(h)}`, name: harnaisName(h) })),
    },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  }

  return (
    <div className={styles.page}>
      <StructuredData data={collectionSchema} />
      <StructuredData data={faqSchema} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Comparateur de harnais', href: HARNAIS_PATH },
      ]} />

      <PageHero
        eyebrow="Comparateur · Harnais"
        title="Harnais pour chien"
        accent={`${N} modèles.`}
        h1={TITLE}
        size="compact"
      />

      <section className={styles.answerSection}>
        <div className={styles.narrow}>
          <div className={styles.intro}>
            <p>
              Un harnais se choisit d’abord à la mesure du tour de poitrail de ton chien, et ensuite selon l’usage : promenade, chien qui tire ou sport. Ce comparateur réunit {N} harnais de {brands.length} marques ({brands.join(', ')}), avec le guide des tailles officiel de chacun : ensemble, ils couvrent les chiens de {minG} à {maxG} cm de tour de poitrail.
            </p>
            <p>
              {front.length} modèles ont un anneau de laisse au poitrail, {antiPull.length} sont présentés par leur fabricant comme anti-traction et {withHandle.length} ont une poignée. Aucun classement ni note : chaque chiffre vient de la page du fabricant, citée sur chaque fiche.
            </p>
          </div>
          <p className={styles.meta}>
            {N} harnais · Données relevées le {isoToFrenchDate('2026-12-30')} · Par l’équipe Canymo
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="taille">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="taille">Quelle taille de harnais pour ton chien ?</h2>
          <HarnaisFinder rows={harnaisRows()} />
          <p className={styles.note}>
            Les tailles se chevauchent souvent d’un modèle à l’autre et parfois au sein d’un même modèle : quand ta mesure tombe dans deux tailles, la fiche du harnais donne le conseil du fabricant.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="mesurer">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="mesurer">Comment mesurer ton chien</h2>
          <ol>
            <li><strong>Tour de poitrail</strong> : passe un mètre ruban souple autour de la cage thoracique, à l’endroit le plus large, juste derrière les pattes avant. C’est la mesure qui décide de la taille chez tous les fabricants du comparateur.</li>
            <li><strong>Tour de cou</strong> : à la base du cou, là où repose un collier. Seuls quelques guides la donnent (Rabbitgoo, Kurgo, Trixie Premium Trekking).</li>
            <li><strong>Serre sans comprimer</strong> : le mètre doit être ajusté, ton chien debout et détendu.</li>
          </ol>
          <p>
            Une fois en place, le harnais doit être ajusté sans gêner le mouvement des épaules ni frotter sous les pattes avant. Si ton chien est encore en croissance, reprends la mesure chaque mois. Pour connaître son gabarit adulte, utilise l’outil <Link href="/outils/poids-adulte-chiot">poids adulte du chiot</Link> ou la fiche de sa race dans le <Link href="/races">guide des races</Link>.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="tableau">
        <div className={styles.container}>
          <h2 id="tableau" className={`display ${styles.sectionTitle}`}>Les {N} harnais <em>comparés</em></h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Harnais</th>
                  <th scope="col">Type</th>
                  <th scope="col">Attache</th>
                  <th scope="col">Tour de poitrail</th>
                  <th scope="col">Tailles</th>
                  <th scope="col">Poignée</th>
                  <th scope="col">Réglages</th>
                </tr>
              </thead>
              <tbody>
                {list.map((h) => {
                  const r = girthRange(h)
                  return (
                    <tr key={h.slug}>
                      <td><Link href={harnaisPath(h)}>{harnaisName(h)}</Link></td>
                      <td>{TYPE_LABELS[h.type]}</td>
                      <td>{attachLabel(h)}</td>
                      <td className={styles.num}>{fmtCm(r.min)} à {fmtCm(r.max)} cm</td>
                      <td className={styles.num}>{h.sizes.length}</td>
                      <td>{yesNo(h.handle)}</td>
                      <td className={styles.num}>{h.adjust_points ?? '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            Classés par marque. « Non précisé » : l’information ne figure pas sur la page du fabricant. Réglages : nombre de points de réglage annoncé par le fabricant.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="types">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="types">Quel type de harnais choisir ?</h2>
          <ul>
            {Object.entries(TYPE_LABELS).map(([key, label]) => {
              const n = HARNAIS.filter((h) => h.type === key).length
              if (!n) return null
              return <li key={key}><strong>{label}</strong> ({n} modèle{n > 1 ? 's' : ''}) : {TYPE_HINTS[key]}.</li>
            })}
          </ul>
          <p>
            Pour un chien qui tire, regarde d’abord les modèles avec une attache au poitrail. Pour courir avec ton chien, un harnais de sport près du corps convient à la promenade rapide ; pour le canicross, il faut un harnais de traction spécifique (voir notre guide du <Link href="/blog/canicross-debutant-comment-commencer-courir-avec-son-chien">canicross pour débutant</Link>). Pour la durée et la fréquence des sorties, lis <Link href="/blog/promener-son-chien-frequence-duree-erreurs-a-eviter">combien de temps promener son chien</Link>.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="faq">Questions fréquentes sur les harnais pour chien</h2>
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
          <h2 id="sources">Sources et méthode</h2>
          <p>Pages produit et guides des tailles officiels, consultés le {isoToFrenchDate('2026-12-30')} :</p>
          <ul className={styles.sources}>
            {list.map((h) => (
              <li key={h.slug}><Src href={h.sizechart_url || h.source_url}>{harnaisName(h)} – guide des tailles</Src></li>
            ))}
          </ul>
          <p className={styles.note}>
            Canymo n’a testé aucun de ces harnais : le comparateur reprend les données publiées par les fabricants, sans note ni classement. Certains boutons des fiches sont des liens affiliés Amazon : la commission éventuelle, sans surcoût pour toi, n’influence ni la liste ni l’ordre des modèles. Les harnais dont le guide des tailles n’est pas lisible en chiffres (Halti, Rogz, certains modèles Hunter) ne sont pas encore inclus.
          </p>
        </div>
      </section>
    </div>
  )
}
