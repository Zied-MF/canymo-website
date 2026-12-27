import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import { BRANDS, CROQUETTES, CROQUETTES_UPDATED } from '@/data/croquettes'
import { isoToFrenchDate } from '@/lib/blogHubs'
import {
  COMPARATEUR_PATH, METHODOLOGIE_PATH, RATION_PATH, RPC_ARTICLE, SELECTIONS, fmtNum, productPath, rpc,
  selectionPath, selectionProducts, sortByRpc, stats, tableRows,
} from '@/lib/croquettes'
import ComparateurTable from '../ComparateurTable'
import base from '../../aliments/aliments.module.css'
import styles from '../comparateur.module.css'

const BASE_URL = 'https://www.canymo.com'
const URL = `${BASE_URL}${COMPARATEUR_PATH}`
const S = stats()
const H1 = `Croquettes chien : comparatif de ${S.count} références`
const TITLE = `Croquettes chien : comparatif de ${S.count} références (composition, kcal)`
const DESCRIPTION = `Comparateur de croquettes pour chien : ${S.count} références de ${S.brands} marques, composition, protéines, matières grasses et kcal relevées chez le fabricant, ration en grammes selon le poids. Sans note ni test inventé.`

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'website', title: H1, description: DESCRIPTION, url: URL },
}

export default function ComparateurPage() {
  const products = sortByRpc(CROQUETTES)
  const brands = BRANDS.filter((b) => CROQUETTES.some((p) => p.brand === b.key))
  const top3 = products.slice(0, 3)
  const themes = SELECTIONS.filter((s) => !s.brand)
  const brandSels = SELECTIONS.filter((s) => s.brand)

  const faq = [
    {
      question: 'Comment comparer des croquettes pour chien ?',
      answer: `Compare d’abord l’énergie (kcal par kilo), qui décide de la quantité à donner, puis les protéines rapportées à cette énergie : le RPC, en grammes de protéines pour 1 000 kcal. Sur ce comparatif, l’énergie va de ${fmtNum(S.kcal.min, 0)} à ${fmtNum(S.kcal.max, 0)} kcal/kg et le RPC de ${S.rpc.min} à ${S.rpc.max} g. Le pourcentage de protéines seul trompe : deux croquettes à 30 % n’apportent pas la même chose si l’une est bien plus calorique.`,
    },
    {
      question: 'Quelles croquettes pour chien ont le plus de protéines ?',
      answer: `Rapportées à l’énergie, ${top3.map((p) => `${p.name} (${rpc(p)} g pour 1 000 kcal)`).join(', ')} arrivent en tête de ce comparatif. Plus de protéines n’est pas toujours mieux : un chien âgé ou malade peut avoir d’autres besoins, demande à ton vétérinaire.`,
    },
    {
      question: 'Pourquoi le comparateur n’affiche-t-il pas de prix ?',
      answer: 'Les prix changent souvent et varient d’un vendeur à l’autre : un prix figé serait vite faux. Ils arriveront quand ils pourront être mis à jour automatiquement, avec le coût par jour pour ton chien.',
    },
    {
      question: 'Le classement est-il influencé par des liens affiliés ?',
      answer: 'Non. L’ordre suit un seul critère public, les protéines pour 1 000 kcal, et tu peux trier sur les autres colonnes. Aucune référence n’est ajoutée, retirée ou déplacée selon une commission, et aucune note ni test n’est inventé.',
    },
    {
      question: 'Combien de croquettes donner à mon chien par jour ?',
      answer: 'Cela dépend de son poids, de son activité, de sa stérilisation et de l’énergie des croquettes. Chaque fiche du comparateur donne la ration en grammes par jour pour plusieurs poids, et le calculateur de ration l’adapte à ton chien.',
    },
  ]

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: H1,
    description: DESCRIPTION,
    url: URL,
    inLanguage: 'fr-FR',
    dateModified: CROQUETTES_UPDATED,
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: `${BASE_URL}${productPath(p)}`,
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

  return (
    <div className={base.page}>
      <StructuredData data={collectionSchema} />
      <StructuredData data={faqSchema} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Comparateur de croquettes', href: COMPARATEUR_PATH },
      ]} />

      <PageHero
        eyebrow={`Comparateur · ${S.count} références · ${S.brands} marques`}
        title="Les croquettes"
        accent="à la loupe."
        h1={H1}
        size="compact"
      />

      <section className={base.answerSection}>
        <div className={base.narrow}>
          <p className={base.answer}>
            Ce comparatif de croquettes pour chien réunit {S.count} références de {S.brands} marques, avec la composition, les protéines, les matières grasses et l’énergie relevées sur la fiche officielle de chaque fabricant. Filtre selon l’âge, la taille ou le besoin de ton chien, puis compare les protéines pour 1 000 kcal et la ration en grammes par jour.
          </p>
          <p className={base.meta}>
            Mis à jour le {isoToFrenchDate(CROQUETTES_UPDATED)} · Par l’équipe Canymo · {S.count} fiches fabricant · <Link href={METHODOLOGIE_PATH} className={base.link}>Notre méthode</Link>
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="comparatif">
        <div className={base.container}>
          <h2 id="comparatif" className={`display ${base.sectionTitle}`}>Compare les <em>{S.count} références</em></h2>
          <ComparateurTable
            rows={tableRows(products)}
            brands={brands.map((b) => ({ key: b.key, name: b.name }))}
            caption="Classement par protéines pour 1 000 kcal (clique sur une colonne pour changer le tri). Valeurs déclarées par les fabricants."
          />
          <p className={base.note} style={{ marginTop: 14 }}>
            Le RPC (protéines pour 1 000 kcal) se calcule avec le pourcentage de protéines et l’énergie : notre article sur le <Link href={RPC_ARTICLE} className={base.link}>rapport protido-calorique des croquettes</Link> détaille le calcul et les repères.
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="marche">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="marche">Ce que montrent les étiquettes</h2>
          <dl className={styles.stats}>
            <div className={base.idItem}><dt>Protéines</dt><dd>{fmtNum(S.protein.min)} à {fmtNum(S.protein.max)} %<small>médiane : {fmtNum(S.protein.median)} %</small></dd></div>
            <div className={base.idItem}><dt>Matières grasses</dt><dd>{fmtNum(S.fat.min)} à {fmtNum(S.fat.max)} %<small>médiane : {fmtNum(S.fat.median)} %</small></dd></div>
            <div className={base.idItem}><dt>Énergie</dt><dd>{fmtNum(S.kcal.min, 0)} à {fmtNum(S.kcal.max, 0)} kcal/kg<small>médiane : {fmtNum(S.kcal.median, 0)} kcal/kg</small></dd></div>
            <div className={base.idItem}><dt>Protéines / 1 000 kcal</dt><dd>{S.rpc.min} à {S.rpc.max} g<small>médiane : {fmtNum(S.rpc.median, 0)} g</small></dd></div>
          </dl>
          <p>
            Entre la croquette la moins énergétique et la plus énergétique du comparatif, l’écart atteint {fmtNum(S.kcal.max - S.kcal.min, 0)} kcal par kilo : pour couvrir les mêmes besoins, ton chien mange environ {Math.round((S.kcal.max / S.kcal.min - 1) * 100)} % de grammes en plus avec la première qu’avec la seconde. C’est pour cela que chaque fiche calcule la quantité en grammes avec l’énergie déclarée, au lieu d’un tableau générique.
          </p>
          <p>
            {S.grainFree} références sur {S.count} sont présentées comme sans céréales par leur marque. Les teneurs sont celles de l’étiquette (produit tel quel) : la composition exacte peut varier légèrement d’un lot à l’autre, et le sac fait foi.
          </p>
        </div>
      </section>

      {themes.length > 0 && (
        <section className={base.section} aria-labelledby="selections">
          <div className={base.container}>
            <h2 id="selections" className={`display ${base.sectionTitle}`}>Les sélections <em>par besoin</em></h2>
            <ul className={base.cards}>
              {themes.map((s) => {
                const list = selectionProducts(s)
                return (
                  <li key={s.slug}>
                    <Link href={selectionPath(s)} className={base.card}>
                      <span className={base.cardTag}>{list.length} références</span>
                      <span className={`${base.cardName} ${base.cardNameSm}`}>{s.h1}</span>
                      <span className={base.cardFacts}>Protéines de {fmtNum(Math.min(...list.map((p) => p.analytic.protein)))} à {fmtNum(Math.max(...list.map((p) => p.analytic.protein)))} %</span>
                      <span className={base.cardCta}>Voir la sélection <ArrowIcon size={14} /></span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      <section className={base.section} aria-labelledby="marques">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="marques">Les marques du comparatif</h2>
          <ul>
            {brands.map((b) => {
              const sel = brandSels.find((s) => s.brand === b.key)
              const n = CROQUETTES.filter((p) => p.brand === b.key).length
              return (
                <li key={b.key}>
                  {sel ? <Link href={selectionPath(sel)}>{`Croquettes ${b.name}`}</Link> : <strong>{b.name}</strong>}
                  {` : ${n} référence${n > 1 ? 's' : ''} (${b.maker}).`}
                </li>
              )
            })}
          </ul>
          <p className={base.note}>
            D’autres marques très demandées arrivent dès que leurs données (composition, constituants analytiques et énergie) sont lisibles sur leur site officiel : une référence sans ces trois éléments n’est pas publiée.
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="methode">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="methode">Comment ce comparatif est construit</h2>
          <ul>
            <li>Chaque chiffre vient de la fiche officielle du produit, relevée le {isoToFrenchDate(CROQUETTES_UPDATED)}, avec le lien vers cette fiche.</li>
            <li>Aucune note, aucun test, aucun avis inventé : le classement suit les protéines pour 1 000 kcal, et tu peux trier sur toutes les colonnes.</li>
            <li>La ration en grammes utilise la formule de notre <Link href={RATION_PATH}>calculateur de ration</Link>, avec l’énergie déclarée de chaque croquette.</li>
            <li>Les aliments vétérinaires sur prescription ne sont pas comparés ici.</li>
          </ul>
          <p><Link href={METHODOLOGIE_PATH}>Lire la méthodologie complète du comparateur</Link></p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="faq">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="faq">Questions fréquentes sur les croquettes pour chien</h2>
          {faq.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={base.ctaSection}>
        <div className={base.container}>
          <div className={base.cta}>
            <span className={`eyebrow ${base.ctaEyebrow}`}>Passe à l’action</span>
            <h2>Calcule sa ration <em>au gramme près.</em></h2>
            <p>Indique son poids, son activité et l’énergie de ses croquettes : le calculateur donne la quantité par jour et par repas. Gratuit, sans inscription.</p>
            <div className={base.ctaButtons}>
              <Link href={RATION_PATH} className="btn btn--gold btn--arrow">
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
