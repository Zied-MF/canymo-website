import Link from 'next/link'
import StructuredData from '@/components/StructuredData/StructuredData'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import PageHero from '@/components/PageHero/PageHero'
import { isoToFrenchDate } from '@/lib/blogHubs'
import {
  GROWTH_BREEDS, OUTILS_PATH, OUTILS_UPDATED, SOURCES, WEEKS_PER_MONTH, adultShare, fmtNum, growthTable, weeksToMonths,
} from '@/lib/outils'
import PuppyWeightCalculator from './PuppyWeightCalculator'
import styles from '../outils.module.css'

const PATH = '/outils/poids-adulte-chiot'
const URL = `https://www.canymo.com${PATH}`
const TITLE = 'Poids adulte du chiot : calcul et tableau de croissance par race'
const H1 = 'Quel poids fera ton chiot adulte ? Calcul et tableau de croissance'
const DESCRIPTION = 'Estime le poids adulte de ton chiot à partir de son âge et de son poids, avec les courbes de croissance publiées pour 12 races. Tableau du poids du chiot par mois et âge adulte selon la taille.'
const TABLE_MONTHS = [2, 3, 4, 6, 9, 12]

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'website', title: H1, description: DESCRIPTION, url: URL, modifiedTime: OUTILS_UPDATED },
}

const lab = GROWTH_BREEDS.find((b) => b.key === 'labrador')
const labShare12 = adultShare(lab, 12)

const faqs = [
  {
    q: 'Comment savoir quel poids fera mon chiot adulte ?',
    a: `On divise son poids actuel par la part du poids adulte qu’un chiot de sa race atteint en moyenne à son âge. Ces parts viennent des courbes de croissance publiées en 2004 dans le Journal of Nutrition pour 12 races. Exemple : un chiot labrador de 12 semaines a en moyenne ${fmtNum(labShare12 * 100, 0)} % de son poids adulte ; s’il pèse 8 kg, son poids adulte estimé est d’environ ${fmtNum(8 / labShare12, 0)} kg. Le calculateur ci-dessus fait ce calcul.`,
  },
  {
    q: 'À quel âge un chien est-il adulte ?',
    a: 'Côté poids, les chiots de très petites, petites et moyennes races atteignent 99 % de leur poids adulte vers 9 à 10 mois, ceux des grandes et géantes races vers 11 à 15 mois (Journal of Nutrition, 2004). Côté squelette, le Merck Veterinary Manual situe la fin de la croissance vers 8 à 12 mois chez les petites et moyennes races, et jusqu’à 10 à 16 mois chez les grandes et géantes. La maturité physique et sociale complète arrive plus tard, en général vers 3 à 4 ans (AAHA).',
  },
  {
    q: 'Jusqu’à quel âge un chiot grandit-il ?',
    a: 'Sa croissance rapide s’arrête vers 6 à 9 mois selon la race et la taille (AAHA). Il continue ensuite de prendre du poids plus lentement jusqu’à 9 à 10 mois pour un petit chien, et jusqu’à 11 à 15 mois pour un grand ou un géant.',
  },
  {
    q: 'L’estimation marche-t-elle pour un chiot croisé ?',
    a: 'Seulement de façon approximative. Les courbes ont été établies sur des chiots de race pure, élevés dans un même centre. Pour un croisé, choisis la race de l’étude dont le gabarit adulte attendu est le plus proche, et refais le calcul à plusieurs âges : plus le chiot est âgé, plus l’estimation est fiable.',
  },
  {
    q: 'À quelle fréquence peser un chiot ?',
    a: 'Toutes les semaines pendant la croissance. Le Merck Veterinary Manual recommande de suivre de près la prise de poids, chaque semaine, et d’ajuster la ration en fonction. Une courbe régulière compte plus qu’un chiffre isolé.',
  },
]

export default function PoidsAdulteChiotPage() {
  const table = growthTable(TABLE_MONTHS)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Calculateur du poids adulte du chiot',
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
  const kg = (n) => fmtNum(n, n < 10 ? 1 : 0)

  return (
    <>
      <StructuredData data={faqSchema} />
      <StructuredData data={appSchema} />
      <div style={{ paddingTop: 80, background: 'var(--cream)' }}>
        <Breadcrumb items={[
          { label: 'Accueil', href: '/' },
          { label: 'Outils', href: OUTILS_PATH },
          { label: 'Poids adulte du chiot', href: PATH },
        ]} />
        <PageHero
          eyebrow="Outil gratuit"
          title="Son poids d’adulte,"
          accent="dès aujourd’hui."
          h1={H1}
          subtitle={`On estime le poids adulte d’un chiot en divisant son poids actuel par la part de poids adulte qu’il a déjà atteinte, d’après la courbe de croissance de sa race. Un labrador de 3 mois en a par exemple atteint ${fmtNum(adultShare(lab, 3 * WEEKS_PER_MONTH) * 100, 0)} % en moyenne.`}
          size="compact"
        />
      </div>

      <section className={styles.section}>
        <div className={styles.container}>
          <PuppyWeightCalculator />
        </div>
      </section>

      <section className={`${styles.section} ${styles.content}`}>
        <div className={styles.narrow}>
          <p className={styles.meta}>Mis à jour le {isoToFrenchDate(OUTILS_UPDATED)} · L’équipe Canymo</p>

          <h2>Tableau du poids du chiot par mois</h2>
          <p>
            Poids moyen des chiots selon leur âge, calculé avec les courbes de croissance de l’étude du Journal of Nutrition
            (<a href={SOURCES.hawthorne.url} target="_blank" rel="noopener noreferrer">Hawthorne et al., 2004</a>),
            mâles et femelles confondus. Ce sont des moyennes : un chiot en bonne santé peut s’en écarter.
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Race</th>
                  {TABLE_MONTHS.map((m) => <th key={m} className={styles.num}>{m} mois</th>)}
                  <th className={styles.num}>Adulte</th>
                </tr>
              </thead>
              <tbody>
                {table.map(({ breed, weights }) => (
                  <tr key={breed.key}>
                    <td>{breed.raceSlug ? <Link href={`/races/${breed.raceSlug}`}>{breed.name}</Link> : breed.name}</td>
                    {weights.map((w, i) => <td key={TABLE_MONTHS[i]} className={styles.num}>{kg(w)} kg</td>)}
                    <td className={styles.num}>{kg(breed.adult)} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.tableNote}>
            Calcul : poids adulte × part du poids adulte atteinte à l’âge donné, selon la courbe logistique publiée pour
            chaque race. Le poids adulte est la moyenne des chiens suivis dans l’étude, élevés au centre WALTHAM au Royaume-Uni.
            Les valeurs à 2 mois sont les moins sûres : c’est l’âge auquel une partie des chiots a commencé à être suivie.
          </p>

          <h2>À quel âge un chien est-il adulte ?</h2>
          <p>
            Tout dépend de sa taille. Dans l’étude de 2004, qui a pesé 173 chiots de 12 races chaque semaine, les chiots
            de très petites, petites et moyennes races atteignent 99 % de leur poids adulte vers <strong>9 à 10 mois</strong>,
            et ceux des grandes et géantes races vers <strong>11 à 15 mois</strong>
            (<a href={SOURCES.hawthorne.url} target="_blank" rel="noopener noreferrer">Journal of Nutrition</a>).
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Race</th>
                  <th>Gabarit</th>
                  <th className={styles.num}>50 % du poids adulte</th>
                  <th className={styles.num}>99 % du poids adulte</th>
                  <th className={styles.num}>Chiots suivis</th>
                </tr>
              </thead>
              <tbody>
                {GROWTH_BREEDS.map((b) => (
                  <tr key={b.key}>
                    <td>{b.name}</td>
                    <td>{b.size}</td>
                    <td className={styles.num}>{fmtNum(weeksToMonths(b.x0), 1)} mois</td>
                    <td className={styles.num}>{fmtNum(weeksToMonths(b.t99), 1)} mois</td>
                    <td className={styles.num}>{b.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.tableNote}>
            Âges publiés en semaines (Hawthorne et al., 2004, tableau 1), convertis en mois.
          </p>
          <p>
            Le squelette suit le même rythme : le <a href={SOURCES.merck.url} target="_blank" rel="noopener noreferrer">Merck
            Veterinary Manual</a> situe la fin de la croissance vers 8 à 12 mois chez les petites et moyennes races, et
            jusqu’à 10 à 16 mois chez les grandes et géantes. L’<a href={SOURCES.aaha.url} target="_blank" rel="noopener noreferrer">AAHA</a> fixe
            la fin de la croissance rapide vers 6 à 9 mois, et la maturité physique et sociale complète vers 3 à 4 ans.
          </p>

          <h2>Comment le calcul fonctionne</h2>
          <p>
            Pour chaque race, l’étude a ajusté une courbe de croissance en « S » (courbe logistique) : le chiot grandit
            lentement, puis très vite, puis de moins en moins vite jusqu’à son poids adulte. Cette courbe donne la part
            du poids adulte atteinte à chaque âge :
          </p>
          <p className={styles.formula}>part = 1 / (1 + e<sup>−(âge − x0) × r</sup>)</p>
          <p>
            L’âge est en semaines, <em>x0</em> est l’âge auquel le chiot atteint la moitié de son poids adulte et <em>r</em> sa
            vitesse de croissance, publiés pour chaque race. Le poids adulte estimé vaut ensuite :
            <strong> poids actuel ÷ part</strong>. Exemple : un chiot labrador de 12 semaines a atteint en moyenne
            {' '}{fmtNum(labShare12 * 100, 0)} % de son poids adulte ; s’il pèse 8 kg, il devrait peser environ
            {' '}{fmtNum(8 / labShare12, 0)} kg adulte.
          </p>

          <h2>Les limites de l’estimation</h2>
          <ul>
            <li>
              <strong>Ce sont des moyennes de race.</strong> Les courbes viennent de chiots de race pure, élevés dans un même
              centre et nourris avec des aliments commerciaux pour chiots. Certaines races n’ont que 3 ou 4 chiots suivis
              (papillon, mastiff, saint-bernard) : leur courbe est moins sûre.
            </li>
            <li>
              <strong>Plus le chiot est jeune, plus l’erreur grossit.</strong> À 8 semaines, un labrador n’a qu’environ
              {' '}{fmtNum(adultShare(lab, 8) * 100, 0)} % de son poids adulte : une erreur de pesée est multipliée par
              plus de 5 dans l’estimation.
            </li>
            <li>
              <strong>Un croisé n’a pas de courbe à lui.</strong> Choisis la race de gabarit proche et refais le calcul
              plusieurs fois au fil des semaines.
            </li>
            <li>
              <strong>Peu de données existent.</strong> Le Merck Veterinary Manual le rappelle : seules des données limitées
              ont été publiées sur les courbes de croissance par race. Des courbes par gabarit, établies sur près de
              50 000 chiens, existent pour les vétérinaires (<a href={SOURCES.salt.url} target="_blank" rel="noopener noreferrer">Salt et al., 2017</a>) :
              demande-les au tien.
            </li>
          </ul>
          <p>
            Pendant toute la croissance, pèse ton chiot chaque semaine et ajuste sa ration avec ton vétérinaire. Notre guide
            sur le <Link href="/blog/suivi-poids-chien-pourquoi-comment">suivi du poids du chien</Link> explique comment
            le peser, et le <Link href="/blog/poids-ideal-chien-race-tableau-complet">tableau du poids idéal par race</Link> donne
            les fourchettes adultes des races les plus courantes.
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
            {['hawthorne', 'merck', 'aaha', 'salt'].map((k) => (
              <li key={k}><a href={SOURCES[k].url} target="_blank" rel="noopener noreferrer">{SOURCES[k].label}</a></li>
            ))}
          </ul>

          <h2>Nos autres outils</h2>
          <p>
            Calcule l’<Link href="/outils/age-chien-age-humain">âge de ton chien en âge humain</Link>, ou, une fois sa
            croissance finie, sa <Link href="/calculateur-ration-chien">ration de croquettes d’adulte</Link>. Tous nos
            calculateurs sont sur la page <Link href={OUTILS_PATH}>outils pour chien</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
