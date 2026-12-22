import Link from 'next/link'
import StructuredData from '@/components/StructuredData/StructuredData'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import PageHero from '@/components/PageHero/PageHero'
import { isoToFrenchDate } from '@/lib/blogHubs'
import { OUTILS_PATH, OUTILS_UPDATED, SIZES, SOURCES, ageTable } from '@/lib/outils'
import AgeCalculator from './AgeCalculator'
import styles from '../outils.module.css'

const PATH = '/outils/age-chien-age-humain'
const URL = `https://www.canymo.com${PATH}`
const TITLE = 'Âge chien en humain : calculateur et tableau de conversion'
const H1 = 'Âge du chien en âge humain : le calculateur'
const DESCRIPTION = 'Calcule l’âge de ton chien en âge humain avec la formule scientifique de 2020 et le tableau de l’AVMA. Tableau de conversion de 2 mois à 16 ans, âge senior selon la taille.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'website', title: H1, description: DESCRIPTION, url: URL, modifiedTime: OUTILS_UPDATED },
}

const faqs = [
  {
    q: 'Comment calculer l’âge de son chien en âge humain ?',
    a: 'La méthode la plus récente est la formule publiée en 2020 dans Cell Systems : âge humain = 16 × ln(âge du chien) + 31, avec l’âge du chien en années et ln le logarithme népérien. Elle vient de l’horloge épigénétique de 104 labradors. L’AVMA, l’association des vétérinaires américains, propose aussi un tableau simple pour un chien de taille moyenne. Le calculateur ci-dessus donne les deux résultats.',
  },
  {
    q: 'Un an de chien, c’est combien en âge humain ?',
    a: 'Un chien de 1 an a l’âge biologique d’un humain d’environ 31 ans selon la formule épigénétique de 2020, et de 15 ans selon le tableau de l’AVMA pour un chien de taille moyenne. Dans les deux cas, on est loin des 7 ans de la règle populaire : la première année compte beaucoup plus.',
  },
  {
    q: 'La règle « 1 an de chien = 7 ans d’humain » est-elle vraie ?',
    a: 'Non. L’AVMA le dit clairement : les chiens ne vieillissent pas au rythme de 7 années humaines par année de chien. Le vieillissement est très rapide pendant les deux premières années, puis ralentit. C’est pour cela que la formule de 2020 est logarithmique.',
  },
  {
    q: 'À partir de quel âge un chien est-il senior ?',
    a: 'Un chien est considéré comme senior quand il entre dans le dernier quart de son espérance de vie estimée (AAHA, AVMA). L’AVMA situe ce cap entre 8 et 11 ans pour un petit chien de moins de 9 kg, entre 8 et 10 ans pour un chien moyen, entre 8 et 9 ans pour un grand chien et entre 6 et 7 ans pour un chien géant de plus de 41 kg.',
  },
  {
    q: 'Les grands chiens vieillissent-ils plus vite que les petits ?',
    a: 'Oui : les grandes et les géantes races vivent en moyenne moins longtemps et deviennent seniors plus tôt, ce que reflètent les seuils de l’AVMA (6 à 7 ans pour un chien géant contre 8 à 11 ans pour un petit). La formule de 2020 a été établie sur des labradors seulement ; ses auteurs indiquent que des races aux espérances de vie différentes pourraient donner une autre courbe.',
  },
]

export default function AgeChienPage() {
  const rows = ageTable()
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Calculateur d’âge du chien en âge humain',
    url: URL,
    description: DESCRIPTION,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Web',
    isAccessibleForFree: true,
    inLanguage: 'fr-FR',
    dateModified: OUTILS_UPDATED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    publisher: { '@type': 'Organization', name: 'Canymo', url: 'https://www.canymo.com' },
  }

  return (
    <>
      <StructuredData data={faqSchema} />
      <StructuredData data={appSchema} />
      <div style={{ paddingTop: 80, background: 'var(--cream)' }}>
        <Breadcrumb items={[
          { label: 'Accueil', href: '/' },
          { label: 'Outils', href: OUTILS_PATH },
          { label: 'Âge du chien en âge humain', href: PATH },
        ]} />
        <PageHero
          eyebrow="Outil gratuit"
          title="Son âge,"
          accent="en années humaines."
          h1={H1}
          subtitle="Un chien de 1 an a l’âge biologique d’un humain d’environ 31 ans, et un chien de 10 ans celui d’un humain de 68 ans, selon la formule scientifique publiée en 2020. Indique l’âge et la taille de ton chien pour obtenir son âge humain et son étape de vie."
          size="compact"
        />
      </div>

      <section className={styles.section}>
        <div className={styles.container}>
          <AgeCalculator />
        </div>
      </section>

      <section className={`${styles.section} ${styles.content}`}>
        <div className={styles.narrow}>
          <p className={styles.meta}>Mis à jour le {isoToFrenchDate(OUTILS_UPDATED)} · L’équipe Canymo</p>

          <h2>Tableau de conversion : âge du chien en âge humain</h2>
          <p>
            Le tableau donne les deux repères pour chaque âge : la formule épigénétique de 2020 et le tableau de l’AVMA
            pour un chien de taille moyenne (9 à 23 kg). L’AVMA ne publie pas de valeur avant 1 an.
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Âge du chien</th>
                  <th className={styles.num}>Formule épigénétique (Wang, 2020)</th>
                  <th className={styles.num}>Tableau AVMA (chien moyen)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <td>{r.label}</td>
                    <td className={styles.num}>{r.epigenetic} ans</td>
                    <td className={styles.num}>{r.avma !== null ? `${r.avma} ans` : '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.tableNote}>
            Formule : arrondi de 16 × ln(âge) + 31 (<a href={SOURCES.wang.url} target="_blank" rel="noopener noreferrer">Wang et al., 2020</a>).
            Tableau AVMA : <a href={SOURCES.avmaChart.url} target="_blank" rel="noopener noreferrer">Pets age faster than people</a>, chien de 21 à 50 livres.
          </p>

          <h2>Comment calculer l’âge de ton chien en âge humain</h2>
          <h3>La formule épigénétique de 2020</h3>
          <p>
            En 2020, une équipe de l’université de Californie à San Diego a comparé l’« horloge épigénétique » de
            104 labradors, âgés de quelques semaines à 16 ans, à celle de l’humain : certaines marques chimiques
            de l’ADN évoluent avec l’âge de façon comparable chez les deux espèces. Elle en a tiré une formule
            (<a href={SOURCES.wang.url} target="_blank" rel="noopener noreferrer">Cell Systems</a>) :
          </p>
          <p className={styles.formula}>âge humain = 16 × ln(âge du chien) + 31</p>
          <p>
            L’âge du chien s’exprime en années et « ln » est le logarithme népérien (la touche « ln » d’une calculatrice).
            Exemple pour un chien de 4 ans : ln(4) ≈ 1,386 ; 16 × 1,386 + 31 ≈ 53 ans. La formule fait correspondre
            8 semaines chez le chien à environ 9 mois chez l’humain, et l’espérance de vie d’un labrador, 12 ans,
            à environ 70 ans (<a href={SOURCES.nhgri.url} target="_blank" rel="noopener noreferrer">NHGRI</a>).
          </p>
          <h3>Le tableau de l’AVMA</h3>
          <p>
            L’<a href={SOURCES.avmaChart.url} target="_blank" rel="noopener noreferrer">AVMA</a> publie un tableau
            plus simple pour un chien de taille moyenne : 15 ans humains à 1 an, 24 ans à 2 ans, puis 4 à 6 ans de plus
            par année. Ce tableau est approximatif : l’AVMA précise que le poids et la race influencent le vieillissement.
          </p>
          <h3>Pourquoi les deux méthodes ne donnent pas le même résultat</h3>
          <p>
            La formule de 2020 vieillit beaucoup le jeune chien (31 ans à 1 an) puis ralentit fortement : 75 ans à 16 ans,
            contre 87 ans pour l’AVMA. Elle repose sur une mesure biologique, mais sur une seule race et sur des
            prélèvements sanguins ; ses auteurs écrivent que des races aux espérances de vie très différentes
            pourraient suivre une autre courbe. Le tableau de l’AVMA, lui, ne cite pas d’étude. Les deux montrent
            la même chose : la règle des 7 ans est fausse.
          </p>

          <h2>La règle des 7 ans est fausse</h2>
          <p>
            Multiplier l’âge par 7 sous-estime fortement les premières années : à 1 an, la formule de 2020 place ton
            chien à 31 ans et l’AVMA à 15 ans, loin des 7 ans de la règle. L’AVMA le rappelle : les chiens ne
            vieillissent pas au rythme de 7 années humaines par année de chien
            (<a href={SOURCES.avmaSenior.url} target="_blank" rel="noopener noreferrer">AVMA, Senior pets</a>).
          </p>

          <h2>Les étapes de vie du chien et l’âge senior</h2>
          <p>
            L’AAHA, l’association des hôpitaux vétérinaires américains, découpe la vie du chien en étapes
            (<a href={SOURCES.aaha.url} target="_blank" rel="noopener noreferrer">2019 Canine Life Stage Guidelines</a>) :
          </p>
          <ul>
            <li><strong>Chiot</strong> : de la naissance à la fin de la croissance rapide, vers 6 à 9 mois selon la race et la taille.</li>
            <li><strong>Jeune adulte</strong> : jusqu’à la fin de la maturation physique et sociale, en général vers 3 à 4 ans.</li>
            <li><strong>Adulte mûr</strong> : jusqu’au dernier quart de l’espérance de vie estimée.</li>
            <li><strong>Senior</strong> : le dernier quart de l’espérance de vie, jusqu’à la fin de vie.</li>
          </ul>
          <p>Comme l’espérance de vie dépend de la taille, l’âge senior aussi. Les repères de l’AVMA :</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr><th>Taille adulte</th><th>Poids</th><th className={styles.num}>Senior à partir de</th></tr>
              </thead>
              <tbody>
                {Object.values(SIZES).map((s) => (
                  <tr key={s.label}>
                    <td>{s.label}</td>
                    <td>{s.range} ({s.lbs})</td>
                    <td className={styles.num}>{s.senior[0]} à {s.senior[1]} ans</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.tableNote}>
            Source : <a href={SOURCES.avmaSenior.url} target="_blank" rel="noopener noreferrer">AVMA, Senior pets</a> ;
            conversion des livres en kilos arrondie au kilo.
          </p>
          <p>
            Passé ce cap, prévois des bilans vétérinaires plus fréquents et adapte son quotidien : notre guide du{' '}
            <Link href="/blog/chien-senior-adapter-exercice-alimentation-apres-7-ans">chien senior</Link> détaille
            l’exercice et l’alimentation, et notre article sur la{' '}
            <Link href="/blog/age-chien-sante">santé du chien selon l’âge</Link> les contrôles à prévoir à chaque étape.
          </p>

          <h2>Questions fréquentes</h2>
          <div className={styles.faq}>
            {faqs.map((f) => (
              <details key={f.q} className={styles.faqItem}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          <h2>Sources</h2>
          <ul className={styles.sources}>
            {['wang', 'nhgri', 'ucdavis', 'avmaChart', 'avmaSenior', 'aaha'].map((k) => (
              <li key={k}><a href={SOURCES[k].url} target="_blank" rel="noopener noreferrer">{SOURCES[k].label}</a></li>
            ))}
          </ul>

          <h2>Nos autres outils</h2>
          <p>
            Ton chien est encore un chiot ? Estime son <Link href="/outils/poids-adulte-chiot">poids adulte</Link> à partir
            de son âge et de son poids. Il est adulte ? Calcule sa{' '}
            <Link href="/calculateur-ration-chien">ration de croquettes</Link>. Tous nos calculateurs sont sur la page{' '}
            <Link href={OUTILS_PATH}>outils pour chien</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
