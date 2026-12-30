import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import { ALIMENTS, ALIMENTS_GENERAL } from '@/data/aliments'
import { isoToFrenchDate } from '@/lib/blogHubs'
import { frenchTypo } from '@/lib/frenchTypography'
import {
  ALIMENTS_PATH, FAMILY_LABELS, POISON_CENTERS, TOXIC_ARTICLE, VERDICTS, alimentFaq, alimentPath, alimentUpdated,
  alimentSources, chocolateTable, directAnswer, doseTable, fmtNum, getAlimentBySlug, h1, isAllowed,
  relatedAliments, seoTitle,
} from '@/lib/aliments'
import { getAlimentArticles } from '@/lib/alimentLinks'
import styles from '../aliments.module.css'

const BASE_URL = 'https://www.canymo.com'

// Seuls les aliments de data/aliments.js existent : toute autre URL renvoie une 404.
export const dynamicParams = false

export function generateStaticParams() {
  return ALIMENTS.map((a) => ({ aliment: a.slug }))
}

function description(a) {
  const v = VERDICTS[a.verdict].label
  return `${a.name} et chien : ${v.toLowerCase()}. ${isAllowed(a) ? 'Quantité maximale selon le poids, préparation, parties à retirer' : 'Risques, symptômes'} et que faire s’il en a mangé. Sources vétérinaires.`
}

export async function generateMetadata({ params }) {
  const { aliment: slug } = await params
  const a = getAlimentBySlug(slug)
  if (!a) return {}
  const url = `${BASE_URL}${alimentPath(a)}`
  return {
    title: frenchTypo(seoTitle(a)),
    description: description(a),
    alternates: { canonical: url },
    openGraph: { type: 'article', title: frenchTypo(h1(a)), description: description(a), url, modifiedTime: alimentUpdated(a) },
  }
}

// « chocolat au lait » -> « Au lait », « cacao en poudre » reste tel quel
function chocoLabel(food) {
  const f = food.replace(/ \(.*\)/, '').replace(/^chocolat /, '').replace(/ non sucré$/, '')
  return f.charAt(0).toUpperCase() + f.slice(1)
}

function Src({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default async function AlimentPage({ params }) {
  const { aliment: slug } = await params
  const a = getAlimentBySlug(slug)
  if (!a) notFound()

  const url = `${BASE_URL}${alimentPath(a)}`
  const v = VERDICTS[a.verdict]
  const title = h1(a)
  const faq = alimentFaq(a)
  const sources = alimentSources(a)
  const related = relatedAliments(a)
  const alimentArticles = getAlimentArticles(a)
  const allowed = isAllowed(a)
  const doses = allowed ? doseTable(a) : null
  const choco = a.slug === 'chocolat' ? chocolateTable(a) : null
  const tox = a.toxicity

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description(a),
    author: { '@type': 'Organization', name: 'Canymo' },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    datePublished: alimentUpdated(a),
    dateModified: alimentUpdated(a),
    url,
    inLanguage: 'fr-FR',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: { '@type': 'Thing', name: a.name },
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
    <div className={styles.page}>
      <StructuredData data={articleSchema} />
      <StructuredData data={faqSchema} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Aliments', href: ALIMENTS_PATH },
        { label: a.name, href: alimentPath(a) },
      ]} />

      <PageHero
        eyebrow={`${FAMILY_LABELS[a.family]} · Mon chien peut-il en manger ?`}
        title={a.name}
        accent={`${v.short.toLowerCase()}.`}
        h1={frenchTypo(title)}
        size="compact"
      />

      <section className={styles.answerSection}>
        <div className={styles.narrow}>
          <span className={styles.verdict} style={{ color: v.color, background: v.bg }}>
            <span className={styles.verdictDot} aria-hidden="true" />Verdict : {v.label}
          </span>
          <p className={styles.answer}>{directAnswer(a)}</p>
          <p className={styles.meta}>
            Mis à jour le {isoToFrenchDate(alimentUpdated(a))} · Par l’équipe Canymo · {sources.length} sources citées
          </p>
        </div>
      </section>

      {a.verdict === 'toxique' && (
        <section className={styles.section} aria-labelledby="urgence">
          <div className={`${styles.narrow} ${styles.prose}`}>
            <div className={styles.alert} role="note">
              <h2 id="urgence" style={{ fontSize: '1.3rem', marginBottom: 10 }}>{frenchTypo(`Ton chien a mangé ${a.partitive} ?`)}</h2>
              <ul>
                {ALIMENTS_GENERAL.firstAid.map((f) => (
                  <li key={f.text}>{f.text} <span className={styles.cite}>(<Src href={f.url}>{f.label.split(' – ')[0]}</Src>)</span></li>
                ))}
              </ul>
              <p style={{ marginTop: 12 }}>
                <strong>Centres antipoison vétérinaires</strong>, {POISON_CENTERS[0].hours} (pas la nuit) :{' '}
                {POISON_CENTERS.map((c, i) => (
                  <span key={c.phone}>{i > 0 && ' ; '}<Src href={c.url}>{c.short}</Src> au <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a></span>
                ))}. La nuit, appelle les urgences vétérinaires les plus proches.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Quantité */}
      <section className={styles.section} aria-labelledby="quantite">
        <div className={`${styles.narrow} ${styles.prose}`}>
          {allowed && (
            <>
              <h2 id="quantite">{frenchTypo(`Quelle quantité ${a.of} donner à ton chien ?`)}</h2>
              <p>
                Les friandises et aliments ajoutés ne doivent pas dépasser 10 % des calories de la journée (<Src href={ALIMENTS_GENERAL.treatsRule[0].url}>WSAVA</Src>, <Src href={ALIMENTS_GENERAL.treatsRule[1].url}>AAHA</Src>). Avec {fmtNum(a.kcal.value, 0)} kcal pour 100 g ({a.kcal.food}, <Src href={a.kcal.url}>{a.kcal.source}</Src>), voici le plafond par jour selon le poids de ton chien :
              </p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr><th scope="col">Poids du chien</th><th scope="col">Besoin du jour</th><th scope="col">Plafond {a.of}</th></tr>
                  </thead>
                  <tbody>
                    {doses.map((r) => (
                      <tr key={r.weight}><td>{r.weight} kg</td><td>{r.kcal} kcal</td><td><strong>{r.grams} g</strong></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={styles.note}>
                Besoin du jour calculé pour un chien adulte stérilisé, d’activité normale, avec la formule de notre <Link href="/calculateur-ration-chien">calculateur de ration</Link>. Ce plafond vaut pour toutes les friandises de la journée et ne tient compte que des calories : en pratique, commence par quelques petits morceaux, car un excès donne vite des troubles digestifs.
                {a.limit && <> {a.limit.text} (<Src href={a.limit.url}>{a.limit.source}</Src>).</>}
              </p>
            </>
          )}
          {choco && (
            <>
              <h2 id="quantite">Quelle quantité de chocolat est dangereuse ?</h2>
              <p>
                La dose dépend du poids du chien et du type de chocolat. Le tableau donne la quantité qui apporte 20 mg de méthylxanthines par kilo (premiers signes) et 60 mg par kilo (convulsions possibles), d’après les teneurs du <Src href={tox.url}>Merck Veterinary Manual</Src>.
              </p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope="col">Poids du chien</th>
                      {choco.types.map((t) => <th key={t.food} scope="col">{chocoLabel(t.food)}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {choco.rows.map((r) => (
                      <tr key={r.weight}>
                        <td>{r.weight} kg</td>
                        {choco.types.map((t, i) => (
                          <td key={t.food}><strong>{fmtNum(r.cells[0][i])} g</strong><br /><small>convulsions : {fmtNum(r.cells[1][i])} g</small></td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={styles.note}>
                Teneurs en méthylxanthines retenues : {choco.types.map((t) => `${t.food.replace(/ \(.*\)/, '')} ${fmtNum(t.mgPer100g / 100)} mg/g`).join(', ')} ; chocolat blanc 0,04 mg/g. Une quantité plus faible peut déjà rendre ton chien malade : ce tableau sert à mesurer l’urgence, jamais à donner du chocolat.
              </p>
            </>
          )}
          {!allowed && !choco && (
            <>
              <h2 id="quantite">{frenchTypo(`Quelle quantité ${a.of} est dangereuse ?`)}</h2>
              {tox?.noSafeDose ? (
                <p>Aucune quantité n’est reconnue sans danger : la sensibilité varie d’un chien à l’autre et ne dépend pas de la dose de façon prévisible. Toute ingestion se traite comme une urgence (<Src href={tox.url}>{tox.source}</Src>).</p>
              ) : (
                <p>Les sources vétérinaires ne donnent pas de quantité sûre ni de seuil chiffré pour le chien : ne lui en donne pas comme friandise.</p>
              )}
              {tox?.thresholds?.filter((t) => t.effect).map((t) => <p key={t.effect} className={styles.note}>{t.effect}</p>)}
            </>
          )}
        </div>
      </section>

      {/* Préparation et parties à retirer */}
      {(a.preparation || a.partsToAvoid.length > 0) && (
        <section className={styles.section} aria-labelledby="preparation">
          <div className={`${styles.narrow} ${styles.prose}`}>
            <h2 id="preparation">{allowed ? frenchTypo(`Comment donner ${a.definite} à ton chien`) : 'Les parties les plus à risque'}</h2>
            {a.preparation && <p>{a.preparation}</p>}
            {a.partsToAvoid.length > 0 && (
              <>
                <h3>À ne jamais lui donner</h3>
                <ul>
                  {a.partsToAvoid.map((p) => (
                    <li key={p.part}>
                      <strong>{p.part.charAt(0).toUpperCase() + p.part.slice(1)}</strong>{p.why ? ` : ${p.why}` : ''}{p.url && <> (<Src href={p.url}>{p.source}</Src>)</>}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      )}

      {/* Bienfaits */}
      {a.benefits && allowed && (
        <section className={styles.section} aria-labelledby="bienfaits">
          <div className={`${styles.narrow} ${styles.prose}`}>
            <h2 id="bienfaits">Ses apports nutritionnels</h2>
            <p>{a.benefits} Une alimentation complète couvre déjà ses besoins : c’est un plaisir, pas un complément nécessaire.</p>
          </div>
        </section>
      )}

      {/* Risques et toxicité */}
      <section className={styles.section} aria-labelledby="risques">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="risques">Les risques pour ton chien</h2>
          <ul>
            {a.risks.map((r) => (
              <li key={r.text}>{r.text}{r.url && <> (<Src href={r.url}>{r.source}</Src>)</>}</li>
            ))}
          </ul>
          {tox && tox.compound && (
            <>
              <h3>Le composé en cause</h3>
              <p>
                <strong>{tox.compound.charAt(0).toUpperCase() + tox.compound.slice(1)}</strong>.{tox.mechanism ? ` ${tox.mechanism}` : ''}
                {tox.url && <> (<Src href={tox.url}>{tox.source}</Src>)</>}
              </p>
              {tox.thresholds.some((t) => t.dose) && (
                <ul>
                  {tox.thresholds.filter((t) => t.dose).map((t) => (
                    <li key={t.effect}>{t.doseMax ? `${t.dose} à ${t.doseMax}` : `${t.dose}`} mg/kg : {t.effect}</li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </section>

      {/* Symptômes */}
      {a.symptoms.length > 0 && (
        <section className={styles.section} aria-labelledby="symptomes">
          <div className={`${styles.narrow} ${styles.prose}`}>
            <h2 id="symptomes">{allowed ? 'Les symptômes qui doivent t’alerter' : frenchTypo(`Symptômes d’intoxication`)}</h2>
            <ul className={styles.chips}>
              {a.symptoms.map((s) => <li key={s} className={styles.chip}>{s}</li>)}
            </ul>
            <p className={styles.note} style={{ marginTop: 12 }}>
              {tox?.onset && <>Délai d’apparition : {tox.onset} </>}
              {a.symptomsSource && <>Source : <Src href={a.symptomsSource.url}>{a.symptomsSource.label}</Src>.</>}
              {' '}Au moindre doute, appelle ton vétérinaire.
            </p>
            {!allowed && (
              <p>
                Pour connaître les autres aliments dangereux, consulte notre <Link href={TOXIC_ARTICLE}>liste des aliments toxiques pour le chien</Link>.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Articles qui en parlent */}
      {alimentArticles.length > 0 && (
        <section className={styles.section} aria-labelledby="articles">
          <div className={styles.container}>
            <h2 id="articles" className={`display ${styles.sectionTitle}`}>Articles qui <em>en parlent</em></h2>
            <ul className={styles.cards}>
              {alimentArticles.map((art) => (
                <li key={art.slug}>
                  <Link href={`/blog/${art.slug}`} className={styles.card}>
                    <span className={styles.cardTag}>{art.category || 'Article'}</span>
                    <span className={`${styles.cardName} ${styles.cardNameSm}`}>{frenchTypo(art.title)}</span>
                    <span className={styles.cardFacts}>{art.excerpt}</span>
                    <span className={styles.cardCta}>Lire l’article <ArrowIcon size={14} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Aliments proches */}
      <section className={styles.section} aria-labelledby="aliments-proches">
        <div className={styles.container}>
          <h2 id="aliments-proches" className={`display ${styles.sectionTitle}`}>Et ces <em>aliments ?</em></h2>
          <ul className={styles.cards}>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={alimentPath(r)} className={styles.card}>
                  <span className={styles.cardTag} style={{ color: VERDICTS[r.verdict].color }}>{VERDICTS[r.verdict].label}</span>
                  <span className={styles.cardName}>{r.name}</span>
                  <span className={styles.cardFacts}>{frenchTypo(h1(r))}</span>
                  <span className={styles.cardCta}>Voir la réponse <ArrowIcon size={14} /></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.count} style={{ marginTop: 24 }}>
            <Link href={ALIMENTS_PATH} className={styles.link}>Tous les aliments</Link>
            {' · '}
            <Link href={TOXIC_ARTICLE} className={styles.link}>Aliments toxiques pour le chien</Link>
          </p>
        </div>
      </section>

      {/* Questions fréquentes */}
      <section className={styles.section} aria-labelledby="faq">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="faq">{frenchTypo(`Questions fréquentes sur ${a.definite} et le chien`)}</h2>
          {faq.map((item) => (
            <div key={item.question}>
              <h3>{frenchTypo(item.question)}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sources */}
      <section className={styles.section} aria-labelledby="sources">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="sources">Sources</h2>
          <ul className={styles.sources}>
            {sources.map((s) => <li key={s.url}><Src href={s.url}>{s.label}</Src></li>)}
          </ul>
          <p className={styles.note}>Cette page informe, elle ne remplace pas l’avis de ton vétérinaire.</p>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.cta}>
            <span className={`eyebrow ${styles.ctaEyebrow}`}>Passe à l’action</span>
            <h2>Calcule sa ration <em>friandises comprises.</em></h2>
            <p>Indique son poids, son objectif et son activité : le calculateur réserve la part des friandises et donne la quantité de croquettes par jour. Gratuit, sans inscription.</p>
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
