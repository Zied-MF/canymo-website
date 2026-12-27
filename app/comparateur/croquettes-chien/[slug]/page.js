import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import { CROQUETTES, CROQUETTES_UPDATED } from '@/data/croquettes'
import { isoToFrenchDate } from '@/lib/blogHubs'
import { frenchTypo } from '@/lib/frenchTypography'
import {
  AGE_LABELS, COMPARATEUR_PATH, COMPARATEUR_SOURCES, METHODOLOGIE_PATH, SEGMENT_LABELS, SORTS, activeSelections,
  fmt, fullName, getProductBySlug, getSelectionBySlug, kcalPer100g, limitedAnimalSources, merchantLink, productPath,
  rationTable, segment, selectionPath, selectionProducts, selectionsFor, similarProducts, sizeLabel, stats, tableRows,
} from '@/lib/croquettes'
import ComparateurTable from '../ComparateurTable'
import styles from '../../comparateur.module.css'

const BASE_URL = 'https://www.canymo.com'

// Une URL = une sélection publiée ou une recette publiée ; tout le reste renvoie une 404.
export const dynamicParams = false

export function generateStaticParams() {
  return [
    ...activeSelections().map((s) => ({ slug: s.slug })),
    ...CROQUETTES.map((p) => ({ slug: p.slug })),
  ]
}

function Src({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function forWhom(p) {
  const age = { chiot: 'chiot', adulte: 'chien adulte', senior: 'chien senior', tous: 'chien de tout âge' }[p.age]
  return `${age}, ${sizeLabel(p)}`
}

function productDescription(p) {
  return `${fullName(p)} : ${fmt(p.protein)}\u00a0% de protéines, ${fmt(p.fat)}\u00a0% de matières grasses, ${kcalPer100g(p)}\u00a0kcal pour 100 g. Composition complète, ingrédients et ration en grammes par jour selon le poids de ton chien.`
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const s = getSelectionBySlug(slug)
  if (s) {
    const url = `${BASE_URL}${selectionPath(s)}`
    const n = selectionProducts(s).length
    const description = `${s.h1.split(' : ')[0]} : ${n} recettes comparées. ${s.intro}`
    return {
      title: frenchTypo(s.title),
      description,
      alternates: { canonical: url },
      openGraph: { type: 'website', title: frenchTypo(s.h1), description, url },
    }
  }
  const p = getProductBySlug(slug)
  if (!p) return {}
  const url = `${BASE_URL}${productPath(p)}`
  return {
    title: frenchTypo(`${fullName(p)} : composition et ration`),
    description: productDescription(p),
    alternates: { canonical: url },
    openGraph: { type: 'article', title: frenchTypo(`${fullName(p)} : composition, kcal et ration`), description: productDescription(p), url, modifiedTime: p.checked_at },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const s = getSelectionBySlug(slug)
  if (s) return <SelectionPage s={s} />
  const p = getProductBySlug(slug)
  if (!p) notFound()
  return <ProductPage p={p} />
}

function faqSchemaOf(faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}

function Cta() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.cta}>
          <span className={`eyebrow ${styles.ctaEyebrow}`}>Passe à l’action</span>
          <h2>Calcule sa ration <em>au gramme près.</em></h2>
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
  )
}

/* ------------------------------------------------------------------ */
/* Sélection                                                           */
/* ------------------------------------------------------------------ */

function SelectionPage({ s }) {
  const url = `${BASE_URL}${selectionPath(s)}`
  const items = selectionProducts(s)
  const st = stats(items)
  const all = stats(CROQUETTES.filter((p) => p.age === 'adulte' || p.age === 'tous'))
  const brandsIn = [...new Set(items.map((p) => p.brand))]
  const lowest = [...items].sort((a, b) => a.kcal_per_kg - b.kcal_per_kg)[0]
  const highestProtein = [...items].sort((a, b) => b.protein - a.protein)[0]
  const others = activeSelections().filter((o) => o.slug !== s.slug)
  const S = COMPARATEUR_SOURCES
  const sortLabel = SORTS.find((x) => x.key === s.sortKey)?.label.toLowerCase()

  const faq = [
    {
      question: `Combien de recettes compte la sélection « ${s.label.toLowerCase()} » ?`,
      answer: `${items.length} recettes de ${brandsIn.length} marque${brandsIn.length > 1 ? 's' : ''} (${brandsIn.join(', ')}). Critère retenu : ${s.criteria.charAt(0).toLowerCase()}${s.criteria.slice(1)}`,
    },
    {
      question: 'Laquelle est la moins calorique ?',
      answer: `${fullName(lowest)}, avec ${kcalPer100g(lowest)}\u00a0kcal pour 100 g d’après le fabricant. La médiane de la sélection est de ${fmt(st.kcal / 10, 0)}\u00a0kcal pour 100 g.`,
    },
    {
      question: 'Laquelle a le plus de protéines ?',
      answer: `${fullName(highestProtein)}, avec ${fmt(highestProtein.protein)}\u00a0% de protéines brutes. La médiane de la sélection est de ${fmt(st.protein)}\u00a0%.`,
    },
  ]
  if (s.slug === 'sterilise') {
    faq.push({
      question: 'Combien de croquettes donner à un chien stérilisé ?',
      answer: 'Notre calculateur compte un besoin de 1,6 fois le besoin au repos pour un chien stérilisé d’activité normale, contre 1,8 fois pour un chien entier : à croquettes égales, environ 11 % de grammes en moins. Chaque fiche donne la ration pour les deux cas. Pèse ton chien chaque mois après la stérilisation.',
    })
  }
  if (s.slug === 'sans-cereales') {
    faq.push({
      question: 'Les croquettes sans céréales sont-elles dangereuses ?',
      answer: 'La FDA a enquêté sur des cas de cardiomyopathie dilatée chez des chiens nourris avec des aliments riches en pois, lentilles ou pommes de terre, souvent sans céréales. Elle n’a pas établi de lien de causalité et n’a plus publié de mise à jour depuis décembre 2022. Si ton chien n’a pas d’allergie aux céréales diagnostiquée, parles-en à ton vétérinaire avant de choisir une recette sans céréales.',
    })
  }
  if (s.slug === 'chiot') {
    faq.push({
      question: 'Quelle quantité de croquettes donner à un chiot ?',
      answer: 'Elle dépend de son âge et de son poids adulte attendu : suis le tableau du fabricant, imprimé sur le sac et sur sa page, et pèse ton chiot chaque semaine. Pour estimer son poids adulte, utilise notre outil poids adulte du chiot.',
    })
  }

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url,
    url,
    name: s.h1,
    description: s.intro,
    inLanguage: 'fr-FR',
    dateModified: CROQUETTES_UPDATED,
    isPartOf: { '@type': 'WebSite', name: 'Canymo', url: BASE_URL },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${BASE_URL}${productPath(p)}`, name: fullName(p) })),
    },
  }

  return (
    <div className={styles.page}>
      <StructuredData data={collectionSchema} />
      <StructuredData data={faqSchemaOf(faq)} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Comparateur de croquettes', href: COMPARATEUR_PATH },
        { label: s.label, href: selectionPath(s) },
      ]} />

      <PageHero
        eyebrow={s.kind === 'marque' ? 'Comparateur · Marque' : 'Comparateur · Sélection'}
        title={s.label}
        accent={`${items.length} recettes.`}
        h1={frenchTypo(s.h1)}
        size="compact"
      />

      <section className={styles.answerSection}>
        <div className={styles.narrow}>
          <div className={styles.intro}>
            <p>
              {s.intro} Le comparateur en compte {items.length}, de {brandsIn.length} marque{brandsIn.length > 1 ? 's' : ''}. Leur médiane : {fmt(st.protein)}{'\u00a0'}% de protéines, {fmt(st.fat)}{'\u00a0'}% de matières grasses et {fmt(st.kcal / 10, 0)}{'\u00a0'}kcal pour 100 g{s.kind !== 'age' && s.slug !== 'petit-chien' ? `, contre ${fmt(all.protein)}\u00a0%, ${fmt(all.fat)}\u00a0% et ${fmt(all.kcal / 10, 0)}\u00a0kcal pour l’ensemble des recettes adulte du comparateur` : ''}.
            </p>
            <p><strong>Critère :</strong> {s.criteria} Les recettes sont classées par {sortLabel}, jamais selon une commission (<Link href={METHODOLOGIE_PATH}>méthodologie</Link>).</p>
          </div>
          <p className={styles.meta}>
            {items.length} recettes · Données relevées le {isoToFrenchDate(CROQUETTES_UPDATED)} · Par l’équipe Canymo
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="recettes">
        <div className={styles.container}>
          <h2 id="recettes" className={`display ${styles.sectionTitle}`}>Les recettes <em>comparées</em></h2>
          <ComparateurTable rows={tableRows(items)} groups={[]} sorts={[SORTS.find((x) => x.key === s.sortKey), ...SORTS.filter((x) => x.key !== s.sortKey)]} brands={brandsIn} showFilters={false} />
          <p className={styles.note}>
            Pourcentages tels qu’écrits par le fabricant (produit tel quel) ; énergie publiée par le fabricant. Toutes les recettes : <Link href={COMPARATEUR_PATH} className={styles.link}>comparateur de croquettes pour chien</Link>.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="faq">{frenchTypo(`Questions fréquentes : ${s.h1.split(' : ')[0].toLowerCase()}`)}</h2>
          {faq.map((item) => (
            <div key={item.question}>
              <h3>{frenchTypo(item.question)}</h3>
              <p>
                {item.answer}
                {item.question.startsWith('Quelle quantité') && <> <Link href="/outils/poids-adulte-chiot">Estimer le poids adulte de mon chiot</Link>.</>}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="autres">
        <div className={styles.container}>
          <h2 id="autres" className={`display ${styles.sectionTitle}`}>Les autres <em>sélections</em></h2>
          <ul className={styles.cards}>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={selectionPath(o)} className={styles.card}>
                  <span className={styles.cardTag}>{o.kind === 'marque' ? 'Marque' : 'Sélection'}</span>
                  <span className={`${styles.cardName} ${styles.cardNameSm}`}>{frenchTypo(o.title.split(' : ')[0])}</span>
                  <span className={styles.cardFacts}>{selectionProducts(o).length} recettes</span>
                  <span className={styles.cardCta}>Voir la sélection <ArrowIcon size={14} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="sources">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="sources">Sources</h2>
          <ul className={styles.sources}>
            <li><Src href={S.reglement.url}>{S.reglement.label}</Src></li>
            <li><Src href={S.wsava.url}>{S.wsava.label}</Src></li>
            {s.slug === 'sans-cereales' && <li><Src href={S.fda.url}>{S.fda.label}</Src></li>}
            <li>Composition, ingrédients et énergie : page du fabricant, citée sur chaque fiche recette.</li>
          </ul>
          <p className={styles.note}>
            Certains boutons des fiches sont des liens affiliés Amazon : la commission éventuelle n’influence ni la sélection ni l’ordre des recettes.
          </p>
        </div>
      </section>

      <Cta />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Fiche recette                                                       */
/* ------------------------------------------------------------------ */

function ProductPage({ p }) {
  const url = `${BASE_URL}${productPath(p)}`
  const name = fullName(p)
  const title = `${name} : composition, kcal et ration`
  const seg = stats(segment(p))
  const segLabel = SEGMENT_LABELS[p.age]
  const puppy = p.age === 'chiot'
  const ration = puppy ? null : rationTable(p)
  const ref = ration ? ration[Math.floor((ration.length - 1) / 2)] : null
  const merchant = merchantLink(p)
  const similar = similarProducts(p)
  const inSelections = selectionsFor(p)
  const S = COMPARATEUR_SOURCES
  const kcal100 = kcalPer100g(p)
  const animals = (p.animal_sources || []).filter((a) => a !== 'animal non précisé')
  const unspecified = (p.animal_sources || []).includes('animal non précisé')

  const rows = [
    { label: 'Protéines brutes', value: p.protein, med: seg.protein, unit: '%' },
    { label: 'Matières grasses brutes', value: p.fat, med: seg.fat, unit: '%' },
    { label: 'Cellulose brute (fibres)', value: p.fibre, med: seg.fibre, unit: '%' },
    { label: 'Cendres brutes', value: p.ash, unit: '%' },
    { label: 'Humidité', value: p.moisture, unit: '%' },
    { label: 'Calcium', value: p.calcium, unit: '%' },
    { label: 'Phosphore', value: p.phosphorus, unit: '%' },
    { label: 'Oméga-3', value: p.omega3, unit: '%' },
    { label: 'Oméga-6', value: p.omega6, unit: '%' },
  ].filter((r) => r.value !== null && r.value !== undefined)

  const answer = puppy
    ? `D’après ${p.brand}, ces croquettes pour ${forWhom(p)} contiennent ${fmt(p.protein)}\u00a0% de protéines, ${fmt(p.fat)}\u00a0% de matières grasses et ${kcal100}\u00a0kcal pour 100 g. La ration d’un chiot dépend de son âge et de son poids adulte attendu : suis le tableau du fabricant et pèse-le chaque semaine.`
    : `D’après ${p.brand}, ces croquettes pour ${forWhom(p)} contiennent ${fmt(p.protein)}\u00a0% de protéines, ${fmt(p.fat)}\u00a0% de matières grasses et ${kcal100}\u00a0kcal pour 100 g. Pour un chien stérilisé de ${ref.weight} kg d’activité normale, cela fait environ ${ref.gramsNeutered} g par jour.`

  const faq = []
  if (!puppy) {
    faq.push({
      question: `Combien de ${name} donner par jour ?`,
      answer: `Pour un chien adulte d’activité normale : ${ration.map((r) => `${r.gramsNeutered} g à ${r.weight} kg`).join(', ')} s’il est stérilisé (${ration.map((r) => `${r.gramsIntact} g`).join(', ')} s’il ne l’est pas). Ces quantités sont calculées avec ${kcal100}\u00a0kcal pour 100 g et la formule de notre calculateur de ration ; ajuste-les selon l’évolution de son poids.`,
    })
  }
  faq.push({
    question: `Combien de calories contiennent les croquettes ${name} ?`,
    answer: `${fmt(p.kcal_per_kg, 0)}\u00a0kcal par kilo, soit ${kcal100}\u00a0kcal pour 100 g, d’après ${p.brand}. La médiane des ${seg.count} ${segLabel} du comparateur est de ${fmt(seg.kcal / 10, 0)}\u00a0kcal pour 100 g.`,
  })
  faq.push({
    question: `Les croquettes ${name} sont-elles sans céréales ?`,
    answer: p.grain_free
      ? 'Oui : la composition publiée par le fabricant ne contient aucune céréale.'
      : `Non : la composition contient ${p.cereals.join(', ')}.`,
  })

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: productDescription(p),
    author: { '@type': 'Organization', name: 'Canymo' },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    datePublished: CROQUETTES_UPDATED,
    dateModified: p.checked_at,
    url,
    inLanguage: 'fr-FR',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }

  return (
    <div className={styles.page}>
      <StructuredData data={articleSchema} />
      <StructuredData data={faqSchemaOf(faq)} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Comparateur de croquettes', href: COMPARATEUR_PATH },
        { label: name, href: productPath(p) },
      ]} />

      <PageHero
        eyebrow={`${p.brand} · ${AGE_LABELS[p.age]}`}
        title={p.brand}
        accent={p.name}
        h1={frenchTypo(title)}
        size="compact"
      />

      <section className={styles.answerSection}>
        <div className={styles.narrow}>
          <p className={styles.answer}>{answer}</p>
          <div className={styles.buy}>
            <a href={merchant.url} target="_blank" rel={merchant.rel} className="btn btn--gold btn--arrow">
              <span>{merchant.label}</span>
              <span className="btn__arrow"><ArrowIcon size={18} /></span>
            </a>
            {merchant.affiliate && <span className={styles.disclosure}>Lien affilié : Canymo peut toucher une commission, sans surcoût pour toi.</span>}
          </div>
          <p className={styles.meta}>
            Données relevées le {isoToFrenchDate(p.checked_at)} sur le site {p.brand} · Par l’équipe Canymo
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="identite">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="identite">Pour quel chien ?</h2>
          <ul>
            <li><strong>Âge et taille :</strong> {forWhom(p)}{p.size_text ? ` (« ${p.size_text.replace(/\s*\(.*$/, '')} », d’après ${p.brand})` : ''}.</li>
            {(p.sterilised || p.light) && <li><strong>Poids :</strong> recette {p.sterilised ? 'pour chien stérilisé' : ''}{p.sterilised && p.light ? ' et ' : ''}{p.light ? 'allégée (light ou contrôle du poids)' : ''}, d’après le fabricant.</li>}
            <li><strong>Céréales :</strong> {p.grain_free ? 'aucune dans la composition' : p.cereals.join(', ')}.</li>
            <li><strong>Sources animales :</strong> {animals.join(', ') || 'aucune précisée'}{unspecified ? ', plus des protéines ou graisses animales sans espèce précisée' : ''}{limitedAnimalSources(p) ? ' (sources animales limitées)' : ''}.</li>
            {p.pack_sizes_kg.length > 0 && <li><strong>Formats :</strong> {p.pack_sizes_kg.map((k) => `${fmt(k)} kg`).join(', ')}.</li>}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="composition">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="composition">Composition analytique</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr><th scope="col">Constituant</th><th scope="col">{p.name}</th><th scope="col">Médiane des {seg.count} {segLabel}</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}><td>{r.label}</td><td className={styles.num}><strong>{fmt(r.value, 2)} {r.unit}</strong></td><td className={styles.num}>{r.med !== undefined ? `${fmt(r.med, 2)} ${r.unit}` : '—'}</td></tr>
                ))}
                <tr><td>Énergie</td><td className={styles.num}><strong>{kcal100}{'\u00a0'}kcal / 100 g</strong></td><td className={styles.num}>{fmt(seg.kcal / 10, 0)}{'\u00a0'}kcal / 100 g</td></tr>
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            Valeurs publiées par {p.brand} (<Src href={p.source_url}>page du fabricant</Src>), pour le produit tel quel. Énergie : « {p.kcal_raw} ». Les médianes sont calculées sur les recettes du comparateur.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="ingredients">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="ingredients">Ingrédients</h2>
          <p className={styles.ingredients}>{p.ingredients}</p>
          <p className={styles.note}>Composition relevée sur la page du fabricant, ingrédients classés du plus présent au moins présent. Elle peut changer : la liste imprimée sur le sac fait foi.</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="ration">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="ration">{puppy ? 'Quelle ration pour un chiot ?' : 'Quelle ration par jour ?'}</h2>
          {puppy ? (
            <p>
              Un chiot a besoin de plus d’énergie qu’un adulte, et ce besoin change chaque mois : la formule d’entretien de notre calculateur ne s’applique pas. Suis le tableau de rationnement de {p.brand} (sur le sac et sur sa <Src href={p.source_url}>page</Src>), selon son âge et son poids adulte attendu, que tu peux estimer avec notre outil <Link href="/outils/poids-adulte-chiot">poids adulte du chiot</Link>.
            </p>
          ) : (
            <>
              <p>Ration d’entretien d’un chien adulte d’activité normale (30 min à 1 h de promenade par jour), avec {kcal100}{'\u00a0'}kcal pour 100 g :</p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr><th scope="col">Poids du chien</th><th scope="col">Stérilisé</th><th scope="col">Non stérilisé</th></tr>
                  </thead>
                  <tbody>
                    {ration.map((r) => (
                      <tr key={r.weight}>
                        <td>{r.weight} kg</td>
                        <td className={styles.num}><strong>{r.gramsNeutered} g</strong><span className={styles.small}>{r.kcalNeutered}{'\u00a0'}kcal</span></td>
                        <td className={styles.num}><strong>{r.gramsIntact} g</strong><span className={styles.small}>{r.kcalIntact}{'\u00a0'}kcal</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={styles.note}>
                Calcul : besoin au repos 70 × poids<sup>0,75</sup>, multiplié par 1,6 (stérilisé) ou 1,8 (non stérilisé), puis divisé par l’énergie des croquettes. C’est la formule de notre <Link href="/calculateur-ration-chien">calculateur de ration</Link>, qui tient aussi compte de l’activité, d’un objectif de perte ou de prise de poids et des friandises. {p.age === 'senior' && 'Un chien senior moins actif a souvent besoin de moins : utilise le niveau d’activité « faible » du calculateur. '}Le tableau du fabricant peut donner un chiffre un peu différent ; dans tous les cas, pèse ton chien chaque mois.
              </p>
            </>
          )}
        </div>
      </section>

      {inSelections.length > 0 && (
        <section className={styles.section} aria-labelledby="selections">
          <div className={`${styles.narrow} ${styles.prose}`}>
            <h2 id="selections">Dans quelles sélections ?</h2>
            <ul>
              {inSelections.map((s) => (
                <li key={s.slug}><Link href={selectionPath(s)}>{frenchTypo(s.title.split(' : ')[0])}</Link> ({selectionProducts(s).length} recettes)</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={styles.section} aria-labelledby="proches">
        <div className={styles.container}>
          <h2 id="proches" className={`display ${styles.sectionTitle}`}>Recettes <em>comparables</em></h2>
          <ul className={styles.cards}>
            {similar.map((q) => (
              <li key={q.slug}>
                <Link href={productPath(q)} className={styles.card}>
                  <span className={styles.cardTag}>{q.brand} · {AGE_LABELS[q.age]}</span>
                  <span className={`${styles.cardName} ${styles.cardNameSm}`}>{fullName(q)}</span>
                  <span className={styles.cardFacts}>{fmt(q.protein)}{'\u00a0'}% protéines · {fmt(q.fat)}{'\u00a0'}% matières grasses · {kcalPer100g(q)}{'\u00a0'}kcal / 100 g</span>
                  <span className={styles.cardCta}>Voir la fiche <ArrowIcon size={14} /></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.count} style={{ marginTop: 24 }}>
            <Link href={COMPARATEUR_PATH} className={styles.link}>Comparer toutes les croquettes pour chien</Link>
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="faq">{frenchTypo(`Questions fréquentes sur ${name}`)}</h2>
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
            <li><Src href={p.source_url}>{p.brand} – {p.source_name}</Src> (consulté le {isoToFrenchDate(p.checked_at)})</li>
            <li><Src href={S.reglement.url}>{S.reglement.label}</Src></li>
          </ul>
          <p className={styles.note}>
            Canymo n’a pas testé ce produit : cette fiche reprend les données publiées par le fabricant. {merchant.affiliate ? 'Le bouton Amazon est un lien affilié ; la commission éventuelle n’influence pas le comparateur' : 'Aucune commission n’influence le comparateur'} (<Link href={METHODOLOGIE_PATH}>méthodologie</Link>). Cette page ne remplace pas l’avis de ton vétérinaire.
          </p>
        </div>
      </section>

      <Cta />
    </div>
  )
}
