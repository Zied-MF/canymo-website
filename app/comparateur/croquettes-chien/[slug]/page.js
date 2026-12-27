import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import { CROQUETTES, CROQUETTES_UPDATED } from '@/data/croquettes'
import { isoToFrenchDate } from '@/lib/blogHubs'
import {
  AGE_LABELS, AMAZON_DISCLOSURE, COMPARATEUR_PATH, METHODOLOGIE_PATH, RATION_PATH, RPC_ARTICLE, SELECTIONS,
  SIZE_LABELS, brandSelection, buyLink, directAnswer, fmtNum, getBrand, getProductBySlug, getSelectionBySlug,
  isPuppy, kcalPer100g, listFacts, productDescription, productFaq, productH1, productPath, rationTable,
  referenceWeight, relatedProducts, rpc, selectionFaq, selectionPath, selectionProducts, selectionTitle, stats,
  tableRows, tags,
} from '@/lib/croquettes'
import ComparateurTable from '../../ComparateurTable'
import RationWidget from '../../RationWidget'
import base from '../../../aliments/aliments.module.css'
import styles from '../../comparateur.module.css'

const BASE_URL = 'https://www.canymo.com'

// Une même route sert les sélections (/sans-cereales, /chiot, /hills…) et les fiches produit.
export const dynamicParams = false

export function generateStaticParams() {
  const slugs = [...SELECTIONS.map((s) => s.slug), ...CROQUETTES.map((p) => p.slug)]
  if (new Set(slugs).size !== slugs.length) throw new Error('Comparateur : un slug de produit est identique à celui d’une sélection')
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const sel = getSelectionBySlug(slug)
  if (sel) {
    const list = selectionProducts(sel)
    const url = `${BASE_URL}${selectionPath(sel)}`
    const title = selectionTitle(sel, list.length)
    const description = `${sel.h1} : ${list.length} références comparées avec la composition, les protéines, les matières grasses et l’énergie du fabricant, et la ration en grammes selon le poids. Sans note ni test inventé.`
    return { title, description, alternates: { canonical: url }, openGraph: { type: 'website', title, description, url } }
  }
  const p = getProductBySlug(slug)
  if (!p) return {}
  const url = `${BASE_URL}${productPath(p)}`
  return {
    title: productH1(p),
    description: productDescription(p),
    alternates: { canonical: url },
    openGraph: { type: 'article', title: productH1(p), description: productDescription(p), url, modifiedTime: CROQUETTES_UPDATED },
  }
}

function Src({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function faqSchema(faq) {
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

function Faq({ title, faq }) {
  return (
    <section className={base.section} aria-labelledby="faq">
      <div className={`${base.narrow} ${base.prose}`}>
        <h2 id="faq">{title}</h2>
        {faq.map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className={base.ctaSection}>
      <div className={base.container}>
        <div className={base.cta}>
          <span className={`eyebrow ${base.ctaEyebrow}`}>Passe à l’action</span>
          <h2>Calcule sa ration <em>au gramme près.</em></h2>
          <p>Indique son poids, son objectif et son activité : le calculateur donne la quantité de croquettes par jour et par repas. Gratuit, sans inscription.</p>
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
  )
}

// ---------------- Sélection ----------------
function SelectionPage({ sel }) {
  const list = selectionProducts(sel)
  const s = stats(list)
  const url = `${BASE_URL}${selectionPath(sel)}`
  const title = selectionTitle(sel, list.length)
  const faq = selectionFaq(sel, list)
  const others = SELECTIONS.filter((o) => o.slug !== sel.slug && Boolean(o.brand) === Boolean(sel.brand))
  const brands = [...new Set(list.map((p) => p.brand))]

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    url,
    inLanguage: 'fr-FR',
    dateModified: CROQUETTES_UPDATED,
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: list.length,
      itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${BASE_URL}${productPath(p)}` })),
    },
  }

  return (
    <div className={base.page}>
      <StructuredData data={collectionSchema} />
      <StructuredData data={faqSchema(faq)} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Comparateur de croquettes', href: COMPARATEUR_PATH },
        { label: sel.h1, href: selectionPath(sel) },
      ]} />

      <PageHero
        eyebrow={`Comparateur · ${list.length} références`}
        title={sel.brand ? getBrand(sel.brand).name : sel.label}
        accent="à la loupe."
        h1={title}
        size="compact"
      />

      <section className={base.answerSection}>
        <div className={base.narrow}>
          <p className={base.answer}>
            {list.length} {sel.h1.toLowerCase().startsWith('croquettes') ? sel.h1.charAt(0).toLowerCase() + sel.h1.slice(1) : sel.h1} sont comparées ici{sel.brand ? '' : `, de ${brands.length} marque${brands.length > 1 ? 's' : ''}`}, avec leur composition et leur énergie relevées sur la fiche officielle du fabricant. Leur teneur en protéines va de {fmtNum(s.protein.min)} à {fmtNum(s.protein.max)} %, et {s.top.name} arrive en tête avec {rpc(s.top)} g de protéines pour 1 000 kcal.
          </p>
          <p className={base.meta}>
            Mis à jour le {isoToFrenchDate(CROQUETTES_UPDATED)} · Par l’équipe Canymo · <Link href={METHODOLOGIE_PATH} className={base.link}>Notre méthode</Link>
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="liste">
        <div className={base.container}>
          <h2 id="liste" className={`display ${base.sectionTitle}`}>Les <em>{list.length} références</em></h2>
          <ComparateurTable rows={tableRows(list)} showFilters={false} caption="Classement par protéines pour 1 000 kcal (clique sur une colonne pour changer le tri)." />
        </div>
      </section>

      <section className={base.section} aria-labelledby="criteres">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="criteres">Les critères de cette sélection</h2>
          {sel.intro && <p>{sel.intro}</p>}
          <p>Une référence entre dans cette sélection quand {sel.criterion}. Rien d’autre ne compte : ni la marque, ni un lien commercial.</p>
          <ul>
            <li>Protéines : de {fmtNum(s.protein.min)} à {fmtNum(s.protein.max)} % (médiane {fmtNum(s.protein.median)} %).</li>
            <li>Matières grasses : de {fmtNum(s.fat.min)} à {fmtNum(s.fat.max)} % (médiane {fmtNum(s.fat.median)} %).</li>
            <li>Énergie : de {fmtNum(s.kcal.min, 0)} à {fmtNum(s.kcal.max, 0)} kcal/kg (médiane {fmtNum(s.kcal.median, 0)} kcal/kg).</li>
            <li>Protéines pour 1 000 kcal : de {s.rpc.min} à {s.rpc.max} g. Le calcul est expliqué dans notre article sur le <Link href={RPC_ARTICLE}>RPC des croquettes</Link>.</li>
          </ul>
          <p>
            Pour voir toutes les références et croiser les filtres (âge, taille, stérilisé, light, sans céréales), retourne au <Link href={COMPARATEUR_PATH}>comparatif complet des croquettes pour chien</Link>.
          </p>
        </div>
      </section>

      {others.length > 0 && (
        <section className={base.section} aria-labelledby="autres">
          <div className={base.container}>
            <h2 id="autres" className={`display ${base.sectionTitle}`}>Les autres <em>sélections</em></h2>
            <ul className={base.cards}>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={selectionPath(o)} className={base.card}>
                    <span className={base.cardTag}>{selectionProducts(o).length} références</span>
                    <span className={`${base.cardName} ${base.cardNameSm}`}>{o.h1}</span>
                    <span className={base.cardCta}>Voir la sélection <ArrowIcon size={14} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Faq title={`Questions fréquentes sur les ${sel.h1.charAt(0).toLowerCase() + sel.h1.slice(1)}`} faq={faq} />
      <Cta />
    </div>
  )
}

// ---------------- Fiche produit ----------------
function ProductPage({ p }) {
  const brand = getBrand(p.brand)
  const brandSel = brandSelection(p)
  const a = p.analytic
  const s = stats()
  const url = `${BASE_URL}${productPath(p)}`
  const title = productH1(p)
  const faq = productFaq(p)
  const related = relatedProducts(p)
  const buy = buyLink(p)
  const puppy = isPuppy(p)
  const rations = puppy ? null : rationTable(p)
  const checked = isoToFrenchDate(p.checked)
  const productTags = tags(p)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: productDescription(p),
    author: { '@type': 'Organization', name: 'Canymo' },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    datePublished: CROQUETTES_UPDATED,
    dateModified: p.checked,
    url,
    inLanguage: 'fr-FR',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: { '@type': 'Thing', name: p.name },
  }

  const rows = [
    ['Protéines brutes', a.protein, '%', s.protein.median],
    ['Matières grasses brutes', a.fat, '%', s.fat.median],
    ['Cellulose brute (fibres)', a.fibre, '%', null],
    ['Cendres brutes', a.ash, '%', null],
    ['Humidité', a.moisture, '%', null],
    ['Calcium', a.calcium, '%', null],
    ['Phosphore', a.phosphorus, '%', null],
  ]

  return (
    <div className={base.page}>
      <StructuredData data={articleSchema} />
      <StructuredData data={faqSchema(faq)} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Comparateur de croquettes', href: COMPARATEUR_PATH },
        ...(brandSel ? [{ label: brand.name, href: selectionPath(brandSel) }] : []),
        { label: p.name, href: productPath(p) },
      ]} />

      <PageHero
        eyebrow={`${AGE_LABELS[p.age]} · ${SIZE_LABELS[p.size]} · Données du fabricant`}
        title={brand.name}
        accent="à la loupe."
        h1={title}
        size="compact"
      />

      <section className={base.answerSection}>
        <div className={base.narrow}>
          <p className={base.answer}>{directAnswer(p)}</p>
          <p className={base.meta}>
            Données du fabricant relevées le {checked} · Par l’équipe Canymo · <Link href={METHODOLOGIE_PATH} className={base.link}>Notre méthode</Link>
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="fiche">
        <div className={base.narrow}>
          <h2 id="fiche" className="display" style={{ fontSize: '1.6rem', marginBottom: 16 }}>Fiche d’identité</h2>
          <dl className={base.idCard}>
            <div className={base.idItem}><dt>Marque</dt><dd>{brand.name}<small>{brand.maker}</small></dd></div>
            <div className={base.idItem}><dt>Pour qui</dt><dd>{AGE_LABELS[p.age]} · {SIZE_LABELS[p.size]}<small>« {p.sizeQuote} »</small></dd></div>
            <div className={base.idItem}><dt>Énergie</dt><dd>{fmtNum(p.kcalPerKg, 0)} kcal/kg<small>soit {kcalPer100g(p)} kcal pour 100 g{p.kcalMethod ? `, calculée par la marque avec l’${p.kcalMethod}` : ''}</small></dd></div>
            <div className={base.idItem}><dt>Protéines / 1 000 kcal</dt><dd>{rpc(p)} g<small>médiane du comparateur : {fmtNum(s.rpc.median, 0)} g</small></dd></div>
            <div className={base.idItem}><dt>Revendications</dt><dd>{productTags.length ? productTags.join(' · ') : 'Aucune particulière'}{p.claimNote && <small>{p.claimNote}</small>}</dd></div>
            {p.bags && <div className={base.idItem}><dt>Sacs</dt><dd>{p.bags.map((b) => `${fmtNum(b)} kg`).join(' · ')}</dd></div>}
          </dl>
        </div>
      </section>

      <section className={base.section} aria-labelledby="analyse">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="analyse">{`Constituants analytiques de ${p.name}`}</h2>
          <div className={base.tableWrap}>
            <table className={base.table}>
              <thead>
                <tr><th scope="col">Constituant</th><th scope="col">Teneur déclarée</th><th scope="col">Médiane du comparateur</th></tr>
              </thead>
              <tbody>
                {rows.map(([label, value, unit, med]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td><strong>{value === null || value === undefined ? 'non communiquée' : `${fmtNum(value, 2)} ${unit}`}</strong></td>
                    <td>{med === null ? '—' : `${fmtNum(med)} ${unit}`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={base.note}>
            Teneurs sur le produit tel quel, d’après la <Src href={p.url}>fiche officielle {brand.name}</Src> relevée le {checked}. Énergie déclarée : « {p.kcalQuote} ». Le sac fait foi si les valeurs ont changé.
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="ration">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="ration">{`Quelle quantité de ${p.name} par jour ?`}</h2>
          {puppy ? (
            <>
              <p>
                C’est un aliment pour chiot : ses besoins changent chaque mois et dépendent du poids qu’il aura adulte, ce que la formule pour chien adulte ne prend pas en compte. Suis le tableau de rationnement du fabricant, pèse ton chiot chaque semaine et ajuste avec ton vétérinaire.
              </p>
              <p>
                Pour estimer son poids adulte, utilise notre outil <Link href="/outils/poids-adulte-chiot">poids adulte du chiot</Link>. Une fois adulte, le <Link href={RATION_PATH}>calculateur de ration</Link> prend le relais.
              </p>
            </>
          ) : (
            <>
              <p>
                Avec {fmtNum(p.kcalPerKg, 0)} kcal par kilo, voici la ration d’entretien d’un chien adulte d’activité normale, calculée avec la formule de notre <Link href={RATION_PATH}>calculateur de ration</Link> :
              </p>
              <div className={base.tableWrap}>
                <table className={base.table}>
                  <thead>
                    <tr><th scope="col">Poids du chien</th><th scope="col">Non stérilisé</th><th scope="col">Stérilisé</th></tr>
                  </thead>
                  <tbody>
                    {rations.map((r) => (
                      <tr key={r.weight}><td>{r.weight} kg</td><td><strong>{r.intact} g/jour</strong></td><td><strong>{r.neutered} g/jour</strong></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h3>Calcule pour ton chien</h3>
              <RationWidget kcalPer100g={p.kcalPerKg / 10} defaultWeight={referenceWeight(p)} productName={p.name} />
              <p className={base.note}>
                Point de départ pour un chien à son poids idéal, sans friandises : pèse-le régulièrement et ajuste la ration si son poids bouge. Le tableau du sac peut donner un chiffre différent : il suit la méthode du fabricant.
              </p>
            </>
          )}
        </div>
      </section>

      <section className={base.section} aria-labelledby="composition">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="composition">{`Composition de ${p.name}`}</h2>
          <p className={styles.ingredients}>{p.ingredients}</p>
          <p className={base.note}>
            Composition déclarée par {brand.name}{p.ingredientsLang === 'en' ? ', telle que publiée en anglais sur son site' : ''}, hors additifs (vitamines, oligo-éléments, conservateurs).
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="ou-trouver">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="ou-trouver">{`Où trouver ${p.name} ?`}</h2>
          <div className={styles.buy}>
            <a href={buy.href} target="_blank" rel={buy.rel} className="btn btn--gold btn--arrow">
              <span>{buy.label}</span>
              <span className="btn__arrow"><ArrowIcon size={18} /></span>
            </a>
          </div>
          <p className={base.note} style={{ marginTop: 12 }}>
            {buy.affiliate
              ? <>Lien affilié : si tu achètes après avoir cliqué, Canymo touche une commission, sans surcoût pour toi. {AMAZON_DISCLOSURE} Le classement n’en dépend jamais.</>
              : <>Lien vers la fiche officielle, sans affiliation. Les prix ne sont pas encore affichés : ils changent souvent et varient d’un vendeur à l’autre.</>}
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="proches">
        <div className={base.container}>
          <h2 id="proches" className={`display ${base.sectionTitle}`}>Croquettes <em>comparables</em></h2>
          <ul className={base.cards}>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={productPath(r)} className={base.card}>
                  <span className={base.cardTag}>{getBrand(r.brand).name} · {AGE_LABELS[r.age]}</span>
                  <span className={`${base.cardName} ${base.cardNameSm}`}>{r.name}</span>
                  <span className={base.cardFacts}>{listFacts(r)}</span>
                  <span className={base.cardCta}>Voir la fiche <ArrowIcon size={14} /></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={base.count} style={{ marginTop: 24 }}>
            <Link href={COMPARATEUR_PATH} className={base.link}>Comparer toutes les croquettes pour chien</Link>
            {brandSel && <>{' · '}<Link href={selectionPath(brandSel)} className={base.link}>{`Toutes les croquettes ${brand.name}`}</Link></>}
          </p>
        </div>
      </section>

      <Faq title={`Questions fréquentes sur ${p.name}`} faq={faq} />

      <section className={base.section} aria-labelledby="sources">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="sources">Sources</h2>
          <ul className={base.sources}>
            <li><Src href={p.url}>{`${brand.name} – ${p.officialName} (fiche officielle, relevée le ${checked})`}</Src></li>
            <li><Link href={RATION_PATH}>Canymo – calculateur de ration (formule utilisée pour la ration)</Link></li>
            <li><Link href={RPC_ARTICLE}>Canymo – calculer le rapport protido-calorique (RPC)</Link></li>
          </ul>
          <p className={base.note}>Une erreur ou une recette qui a changé ? <Link href="/contact">Écris-nous</Link>, la fiche est corrigée après vérification sur le site du fabricant.</p>
        </div>
      </section>

      <Cta />
    </div>
  )
}

export default async function ComparateurSlugPage({ params }) {
  const { slug } = await params
  const sel = getSelectionBySlug(slug)
  if (sel) return <SelectionPage sel={sel} />
  const p = getProductBySlug(slug)
  if (!p) notFound()
  return <ProductPage p={p} />
}
