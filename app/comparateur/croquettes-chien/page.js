import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import { CROQUETTES, CROQUETTES_UPDATED } from '@/data/croquettes'
import { isoToFrenchDate } from '@/lib/blogHubs'
import { frenchTypo } from '@/lib/frenchTypography'
import {
  COMPARATEUR_PATH, COMPARATEUR_SOURCES, METHODOLOGIE_PATH, SORTS, activeSelections, brands, clientGroups,
  HUB_GUIDES, fmt, fullName, productPath, selectionPath, selectionProducts, sortByBrand, stats, tableRows,
} from '@/lib/croquettes'
import ComparateurTable from './ComparateurTable'
import RelatedGuides from '@/components/RelatedGuides/RelatedGuides'
import styles from '../comparateur.module.css'

const BASE_URL = 'https://www.canymo.com'
const URL = `${BASE_URL}${COMPARATEUR_PATH}`
const N = CROQUETTES.length
const TITLE = `Croquettes pour chien : comparatif de ${N} recettes (composition, kcal)`
const DESCRIPTION = `Compare ${N} croquettes pour chien de ${brands().length} marques : protéines, matières grasses, fibres, énergie et céréales relevées chez chaque fabricant, avec la ration en grammes selon le poids de ton chien.`

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'website', title: TITLE, description: DESCRIPTION, url: URL },
}

function Src({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function ComparateurPage() {
  const list = sortByBrand(CROQUETTES)
  const brandList = brands()
  const adult = stats(CROQUETTES.filter((p) => p.age === 'adulte' || p.age === 'tous'))
  const puppy = stats(CROQUETTES.filter((p) => p.age === 'chiot'))
  const senior = stats(CROQUETTES.filter((p) => p.age === 'senior'))
  const grainFree = CROQUETTES.filter((p) => p.grain_free).length
  const weightCare = CROQUETTES.filter((p) => p.sterilised || p.light)
  const weightStats = stats(weightCare)
  const selections = activeSelections()
  const needSelections = selections.filter((s) => s.kind !== 'marque')
  const brandSelections = selections.filter((s) => s.kind === 'marque')
  const S = COMPARATEUR_SOURCES

  const faq = [
    {
      question: 'Quelles sont les meilleures croquettes pour chien ?',
      answer: `Aucune recette n’est la meilleure pour tous les chiens : le bon choix dépend de son âge, de sa taille, de son poids et de sa santé. Le WSAVA conseille de regarder qui formule l’aliment (un nutritionniste qualifié), les contrôles qualité du fabricant et l’adéquation au stade de vie, plutôt que les mentions « premium » ou « holistique ». Ce comparateur ne classe pas les recettes par note : il te donne les chiffres publiés par chaque fabricant pour comparer à besoin égal.`,
    },
    {
      question: 'Comment lire la composition analytique des croquettes ?',
      answer: 'Les aliments complets pour chien doivent indiquer la protéine brute, les matières grasses brutes, la cellulose brute (fibres) et les cendres brutes (règlement européen n° 767/2009). Ce sont des pourcentages du produit tel quel. Les ingrédients sont classés du plus présent au moins présent.',
    },
    {
      question: 'Combien de calories contiennent des croquettes pour chien ?',
      answer: `Dans ce comparateur, les recettes adultes vont de ${fmt(adult.kcalMin / 10, 0)} à ${fmt(adult.kcalMax / 10, 0)}\u00a0kcal pour 100 g (médiane ${fmt(adult.kcal / 10, 0)}\u00a0kcal), les recettes chiot ont une médiane de ${fmt(puppy.kcal / 10, 0)}\u00a0kcal pour 100 g. L’énergie n’est pas obligatoire sur l’étiquette en Europe : quand elle manque, demande-la au fabricant, car c’est elle qui fixe la ration.`,
    },
    {
      question: 'Quelle quantité de croquettes donner à mon chien ?',
      answer: 'Elle dépend de son poids, de son activité, de sa stérilisation et de l’énergie des croquettes. Chaque fiche du comparateur donne la ration en grammes par jour pour plusieurs poids, calculée avec la formule de notre calculateur de ration. Pèse ton chien chaque mois et ajuste si son poids bouge.',
    },
    {
      question: 'Les croquettes sans céréales sont-elles meilleures ?',
      answer: `Pas forcément. ${grainFree} recettes du comparateur sont sans céréales ; l’amidon y vient souvent du pois, de la patate douce ou de la pomme de terre. La FDA a enquêté sur un lien possible entre des aliments riches en légumineuses, souvent sans céréales, et la cardiomyopathie dilatée du chien, sans établir de lien de causalité. Parles-en à ton vétérinaire avant de changer.`,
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
    dateModified: CROQUETTES_UPDATED,
    isPartOf: { '@type': 'WebSite', name: 'Canymo', url: BASE_URL },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Croquettes pour chien comparées',
      numberOfItems: list.length,
      itemListElement: list.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE_URL}${productPath(p)}`,
        name: fullName(p),
      })),
    },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
  const breadcrumbs = [
    { label: 'Accueil', href: '/' },
    { label: 'Comparateur de croquettes', href: COMPARATEUR_PATH },
  ]

  return (
    <div className={styles.page}>
      <StructuredData data={collectionSchema} />
      <StructuredData data={faqSchema} />
      <Breadcrumb items={breadcrumbs} />

      <PageHero
        eyebrow="Comparateur"
        title="Les croquettes,"
        accent="chiffres en main."
        h1={frenchTypo(`Croquettes pour chien : le comparatif de ${N} recettes`)}
        subtitle={`${N} recettes de ${brandList.length} marques, avec la composition et l’énergie publiées par chaque fabricant, et la ration en grammes pour ton chien.`}
        size="compact"
      />

      <section className={styles.answerSection}>
        <div className={styles.narrow}>
          <div className={styles.intro}>
            <p>
              Pour comparer des croquettes pour chien, regarde quatre chiffres : protéines, matières grasses, fibres et énergie, à âge et taille de chien égaux. Ce comparatif les relève chez chaque fabricant pour {N} recettes de {brandList.join(', ').replace(/, ([^,]*)$/, ' et $1')}, et calcule la ration de chacune selon le poids de ton chien.
            </p>
            <p>
              Il n’y a pas de note ni de « top 5 » : aucune recette n’est la meilleure pour tous les chiens, et l’ordre des recettes ne dépend d’aucune commission. Filtre par âge, taille ou besoin, trie par protéines ou par énergie, puis ouvre la fiche d’une recette pour voir sa composition complète et sa ration. Le détail des règles est dans notre <Link href={METHODOLOGIE_PATH}>méthodologie</Link>.
            </p>
          </div>
          <p className={styles.meta}>
            {N} recettes · Données relevées le {isoToFrenchDate(CROQUETTES_UPDATED)} · Par l’équipe Canymo
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="comparatif">
        <div className={styles.container}>
          <h2 id="comparatif" className={`display ${styles.sectionTitle}`}>Le comparatif des <em>croquettes</em></h2>
          <ComparateurTable rows={tableRows(list)} groups={clientGroups()} sorts={SORTS} brands={brandList} />
          <p className={styles.note}>
            Pourcentages tels qu’écrits par le fabricant (produit tel quel). Énergie publiée par le fabricant, en kcal pour 100 g. « Céréales » : céréales trouvées dans la composition.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="marche">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="marche">Ce que disent les chiffres des {N} recettes</h2>
          <div className={styles.stats}>
            <div className={styles.stat}><span className={styles.statValue}>{fmt(adult.protein)}{'\u00a0'}%</span><span className={styles.statLabel}>protéines, médiane des {adult.count} recettes adulte</span></div>
            <div className={styles.stat}><span className={styles.statValue}>{fmt(puppy.protein)}{'\u00a0'}%</span><span className={styles.statLabel}>protéines, médiane des {puppy.count} recettes chiot</span></div>
            <div className={styles.stat}><span className={styles.statValue}>{fmt(adult.kcal / 10, 0)}{'\u00a0'}kcal</span><span className={styles.statLabel}>pour 100 g, médiane adulte</span></div>
            <div className={styles.stat}><span className={styles.statValue}>{fmt(weightStats.kcal / 10, 0)}{'\u00a0'}kcal</span><span className={styles.statLabel}>pour 100 g, médiane des {weightStats.count} recettes stérilisé ou light</span></div>
          </div>
          <ul>
            <li>Les protéines des recettes adulte vont de {fmt(adult.proteinMin)} à {fmt(adult.proteinMax)}{'\u00a0'}%, et leur énergie de {fmt(adult.kcalMin / 10, 0)} à {fmt(adult.kcalMax / 10, 0)}{'\u00a0'}kcal pour 100 g : pour un même chien, il faut environ {Math.round((adult.kcalMax / adult.kcalMin - 1) * 100)}{'\u00a0'}% de grammes en plus avec la recette la moins calorique qu’avec la plus calorique.</li>
            <li>Les recettes chiot sont plus riches : médiane de {fmt(puppy.protein)}{'\u00a0'}% de protéines et {fmt(puppy.kcal / 10, 0)}{'\u00a0'}kcal pour 100 g, contre {fmt(adult.protein)}{'\u00a0'}% et {fmt(adult.kcal / 10, 0)}{'\u00a0'}kcal pour l’adulte.</li>
            <li>Les recettes senior ont une médiane de {fmt(senior.protein)}{'\u00a0'}% de protéines et {fmt(senior.kcal / 10, 0)}{'\u00a0'}kcal pour 100 g.</li>
            <li>{grainFree} recettes sur {N} ne contiennent aucune céréale ; les autres utilisent surtout le maïs, le blé ou le riz.</li>
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="selections">
        <div className={styles.container}>
          <h2 id="selections" className={`display ${styles.sectionTitle}`}>Les sélections <em>par besoin</em></h2>
          <ul className={styles.cards}>
            {[...needSelections, ...brandSelections].map((s) => {
              const items = selectionProducts(s)
              return (
                <li key={s.slug}>
                  <Link href={selectionPath(s)} className={styles.card}>
                    <span className={styles.cardTag}>{s.kind === 'marque' ? 'Marque' : 'Sélection'}</span>
                    <span className={`${styles.cardName} ${styles.cardNameSm}`}>{frenchTypo(s.title.split(' : ')[0])}</span>
                    <span className={styles.cardFacts}>{items.length} recettes · {s.criteria.split(' (')[0]}</span>
                    <span className={styles.cardCta}>Voir la sélection <ArrowIcon size={14} /></span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="lire">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="lire">Comment comparer deux croquettes</h2>
          <ol>
            <li><strong>Compare à besoin égal.</strong> Une recette chiot, light ou petite race n’a pas les mêmes chiffres qu’une recette adulte standard : utilise les filtres avant de trier.</li>
            <li><strong>Lis la composition analytique.</strong> Un aliment complet pour chien doit afficher la protéine brute, les matières grasses brutes, la cellulose brute et les cendres brutes (<Src href={S.reglement.url}>règlement n° 767/2009, annexe VII</Src>).</li>
            <li><strong>Regarde l’énergie.</strong> Elle n’est obligatoire sur l’étiquette qu’aux États-Unis ; ailleurs, le fabricant doit pouvoir la donner (<Src href={S.wsava.url}>WSAVA</Src>). C’est elle qui fixe la quantité à donner : une recette moins calorique se donne en plus grande quantité.</li>
            <li><strong>Ne te fie pas aux mots du paquet.</strong> Le WSAVA juge que des mentions comme « premium » ou « holistique » ont peu de valeur pour évaluer un aliment, et conseille de vérifier qui formule la recette et quels contrôles qualité fait le fabricant.</li>
            <li><strong>Calcule la ration.</strong> Chaque fiche donne les grammes par jour selon le poids ; pour un chien qui doit maigrir ou grossir, utilise notre <Link href="/calculateur-ration-chien">calculateur de ration</Link>.</li>
          </ol>
        </div>
      </section>

      <RelatedGuides slugs={HUB_GUIDES} />

      <section className={styles.section} aria-labelledby="faq">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="faq">Questions fréquentes sur les croquettes pour chien</h2>
          {faq.map((item) => (
            <div key={item.question}>
              <h3>{frenchTypo(item.question)}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="sources">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="sources">Sources</h2>
          <ul className={styles.sources}>
            {Object.values(S).map((s) => <li key={s.url}><Src href={s.url}>{s.label}</Src></li>)}
            <li>Composition, ingrédients et énergie de chaque recette : page du fabricant, citée sur chaque fiche.</li>
          </ul>
          <p className={styles.note}>
            Certains boutons « Voir sur Amazon » sont des liens affiliés : si tu achètes après avoir cliqué, Canymo peut toucher une commission, sans surcoût pour toi. Elle n’influence ni la liste ni l’ordre des recettes (<Link href={METHODOLOGIE_PATH}>méthodologie</Link>).
          </p>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.cta}>
            <span className={`eyebrow ${styles.ctaEyebrow}`}>Passe à l’action</span>
            <h2>Calcule sa ration <em>avec tes croquettes.</em></h2>
            <p>Indique son poids, son objectif, son activité et l’énergie de ses croquettes : tu obtiens la quantité à lui donner chaque jour. Gratuit, sans inscription.</p>
            <div className={styles.ctaButtons}>
              <Link href="/calculateur-ration-chien" className="btn btn--gold btn--arrow">
                <span>Calculer sa ration</span>
                <span className="btn__arrow"><ArrowIcon size={18} /></span>
              </Link>
              <a href="https://app.canymo.com" className="btn btn--ghost-light btn--plain">Essayer l’app</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
