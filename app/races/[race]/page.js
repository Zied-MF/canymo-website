import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { ArrowIcon } from '@/components/Icons/Icons'
import { RACES, RACES_UPDATED } from '@/data/races'
import { getRaceImages } from '@/data/raceImages'
import { isoToFrenchDate } from '@/lib/blogHubs'
import { frenchTypo } from '@/lib/frenchTypography'
import {
  RACES_PATH, SIZE_LABELS, calculatorHref, directAnswer, exerciseSentence, fmtNum, fmtRange,
  getRaceBySlug, lifespanSentence, measureLabel, raceFaq, racePath, raceSources, rationTable,
  relatedRaces, weightText,
} from '@/lib/races'
import { getRaceArticles } from '@/lib/raceLinks'
import { raceCroquettesSelection } from '@/lib/raceCroquettes'
import styles from '../races.module.css'

const BASE_URL = 'https://www.canymo.com'

// Seules les races de data/races.js existent : toute autre URL renvoie une 404.
export const dynamicParams = false

export function generateStaticParams() {
  return RACES.map((r) => ({ race: r.slug }))
}

function seoTitle(race) {
  return `${race.name} : poids, caractère et espérance de vie`
}

function description(race) {
  const w = race.weight
  const weight = w.kind === 'observe'
    ? `poids adulte (${fmtNum(w.female[0])} à ${fmtNum(w.male[0])} kg)`
    : `poids idéal (${fmtRange(w.male, 'kg')} pour un mâle)`
  return `${race.name} : ${weight}, espérance de vie, besoins d’exercice, maladies fréquentes et ration de croquettes calculée. Chaque chiffre est sourcé.`
}

export async function generateMetadata({ params }) {
  const { race: slug } = await params
  const race = getRaceBySlug(slug)
  if (!race) return {}
  const url = `${BASE_URL}${racePath(race)}`
  const photos = getRaceImages(race.slug)
  return {
    title: frenchTypo(seoTitle(race)),
    description: description(race),
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: frenchTypo(seoTitle(race)),
      description: description(race),
      url,
      modifiedTime: RACES_UPDATED,
      ...(photos && {
        images: [{ url: `${BASE_URL}${photos.adulte.src}`, width: photos.adulte.width, height: photos.adulte.height, alt: photos.adulte.alt }],
      }),
    },
  }
}

// Balisage ImageObject d'une photo de la fiche
function imageObject(img, caption) {
  return {
    '@type': 'ImageObject',
    contentUrl: `${BASE_URL}${img.src}`,
    url: `${BASE_URL}${img.src}`,
    width: img.width,
    height: img.height,
    caption,
    description: img.alt,
    ...(img.source && { acquireLicensePage: 'https://pixabay.com/service/license-summary/' }),
  }
}

// Lien externe vers une source
function Src({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default async function RacePage({ params }) {
  const { race: slug } = await params
  const race = getRaceBySlug(slug)
  if (!race) notFound()

  const url = `${BASE_URL}${racePath(race)}`
  const h1 = `${race.name} : poids, caractère et espérance de vie`
  const faq = raceFaq(race)
  const ration = rationTable(race)
  const related = relatedRaces(race)
  const sources = raceSources(race)
  const raceArticles = getRaceArticles(race)
  const croquettes = raceCroquettesSelection(race)
  const w = race.weight
  const h = race.height
  const l = race.lifespan
  const photos = getRaceImages(race.slug)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: h1,
    description: description(race),
    author: { '@type': 'Organization', name: 'Canymo' },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    datePublished: RACES_UPDATED,
    dateModified: RACES_UPDATED,
    url,
    inLanguage: 'fr-FR',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: { '@type': 'Thing', name: race.name },
    ...(photos && {
      image: [
        imageObject(photos.adulte, `${race.name} adulte`),
        ...(photos.chiot ? [imageObject(photos.chiot, `Chiot ${race.lower}`)] : []),
      ],
    }),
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
        { label: 'Races de chiens', href: RACES_PATH },
        { label: race.name, href: racePath(race) },
      ]} />

      <PageHero
        eyebrow={`Fiche race · ${SIZE_LABELS[race.size]}`}
        title={race.name}
        accent="en chiffres."
        h1={frenchTypo(h1)}
        size="compact"
      />

      <section className={styles.answerSection}>
        <div className={styles.narrow}>
          <p className={styles.answer}>{directAnswer(race)}</p>
          {photos && (
            <div className={`${styles.photos} ${photos.chiot ? styles.photosDuo : ''}`}>
              {/* Photo principale : chargée tout de suite (pas de chargement différé) */}
              <figure className={styles.photo}>
                <Image
                  src={photos.adulte.src}
                  alt={photos.adulte.alt}
                  width={photos.adulte.width}
                  height={photos.adulte.height}
                  priority
                  fetchPriority="high"
                  loading="eager"
                  sizes="(max-width: 860px) 100vw, 540px"
                  quality={70}
                  className={styles.photoImg}
                  style={{ objectPosition: photos.adulte.position }}
                />
                <figcaption>{race.name} adulte</figcaption>
              </figure>
              {photos.chiot && (
                <figure className={styles.photo}>
                  <Image
                    src={photos.chiot.src}
                    alt={photos.chiot.alt}
                    width={photos.chiot.width}
                    height={photos.chiot.height}
                    sizes="(max-width: 860px) 100vw, 260px"
                    quality={70}
                    className={styles.photoImg}
                    style={{ objectPosition: photos.chiot.position }}
                  />
                  <figcaption>{frenchTypo(`Chiot ${race.lower}`)}</figcaption>
                </figure>
              )}
            </div>
          )}
          <p className={styles.meta}>
            Mis à jour le {isoToFrenchDate(RACES_UPDATED)} · Par l’équipe Canymo · {sources.length} sources citées
          </p>
        </div>
      </section>

      {/* Fiche d'identité */}
      <section className={styles.section} aria-labelledby="identite">
        <div className={styles.narrow}>
          <div className={styles.prose}>
            <h2 id="identite">{frenchTypo(`Fiche d’identité du ${race.lower}`)}</h2>
          </div>
          <dl className={styles.idCard}>
            <div className={styles.idItem}>
              <dt>Origine</dt>
              <dd>{race.fci.origin}<small>Standard FCI n° {race.fci.number}, groupe {race.fci.group}</small></dd>
            </div>
            <div className={styles.idItem}>
              <dt>Poids du mâle</dt>
              <dd>{weightText(race, 'male')}</dd>
            </div>
            <div className={styles.idItem}>
              <dt>Poids de la femelle</dt>
              <dd>{weightText(race, 'female')}</dd>
            </div>
            {h && (
              <div className={styles.idItem}>
                <dt>Taille au garrot</dt>
                <dd>
                  {h.male && <>Mâle : {fmtRange(h.male, 'cm').replace('environ ', '')}</>}
                  {h.male && h.female && <br />}
                  {h.female && <>Femelle : {fmtRange(h.female, 'cm').replace('environ ', '')}</>}
                </dd>
              </div>
            )}
            {l && (
              <div className={styles.idItem}>
                <dt>Espérance de vie</dt>
                <dd>
                  {l.measure === 'categorie' ? l.label : `${fmtNum(l.value)} ans`}
                  <small>{l.measure === 'categorie' ? 'Royal Kennel Club' : `${measureLabel(l.measure)}${l.variety ? ` (${l.variety})` : ''}`}</small>
                </dd>
              </div>
            )}
            {race.exercise && (
              <div className={styles.idItem}>
                <dt>Exercice</dt>
                <dd>{race.exercise.label.charAt(0).toUpperCase() + race.exercise.label.slice(1)}<small>Royal Kennel Club</small></dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {/* Poids */}
      <section className={styles.section} aria-labelledby="poids">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="poids">{frenchTypo(`Poids idéal du ${race.lower}`)}</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr><th scope="col"></th><th scope="col">Mâle</th><th scope="col">Femelle</th></tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className={styles.rowHead}>{w.kind === 'observe' ? 'Poids médian observé' : 'Poids adulte'}</th>
                  <td>{w.kind === 'observe' ? `${fmtNum(w.male[0])} kg` : fmtRange(w.male, 'kg')}</td>
                  <td>{w.kind === 'observe' ? `${fmtNum(w.female[0])} kg` : fmtRange(w.female, 'kg')}</td>
                </tr>
                {w.iqr && (
                  <tr>
                    <th scope="row" className={styles.rowHead}>Moitié des chiens entre</th>
                    <td>{fmtRange(w.iqr.male, 'kg')}</td>
                    <td>{fmtRange(w.iqr.female, 'kg')}</td>
                  </tr>
                )}
                {h && (
                  <tr>
                    <th scope="row" className={styles.rowHead}>Taille au garrot</th>
                    <td>{h.male ? fmtRange(h.male, 'cm').replace('environ ', '') : 'non précisée'}</td>
                    <td>{h.female ? fmtRange(h.female, 'cm').replace('environ ', '') : 'non précisée'}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p>
            Source du poids : <Src href={w.url}>{w.source}</Src>
            {h && <> ; taille : <Src href={h.url}>{h.source}</Src></>}.
          </p>
          {w.note && <p className={styles.note}>{w.note}</p>}
          <p>
            Ces fourchettes décrivent un chien adulte en bonne condition. Pour savoir si ton chien est à son poids, regarde aussi sa silhouette : tu dois sentir ses côtes sans appuyer et voir sa taille d’en haut. Notre guide{' '}
            <Link href="/blog/comment-savoir-si-mon-chien-est-en-surpoids-test-visuel">pour savoir si ton chien est en surpoids</Link> détaille ce test, et notre{' '}
            <Link href="/blog/poids-ideal-chien-race-tableau-complet">tableau du poids idéal par race</Link> compare les gabarits.
          </p>
        </div>
      </section>

      {/* Ration type */}
      <section className={styles.section} aria-labelledby="ration">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="ration">{frenchTypo(`Combien de croquettes pour un ${race.lower} ?`)}</h2>
          <p>
            Ration d’entretien d’un {race.lower} adulte stérilisé, calculée avec la même formule que notre calculateur : besoin énergétique au repos (70 × poids<sup>0,75</sup>) multiplié par un facteur d’activité, pour des croquettes à {ration.kcalPer100g} kcal pour 100 g et sans friandises.
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Activité</th>
                  {ration.sexes.map((s) => (
                    <th key={s.key} scope="col">{s.label} de {fmtNum(s.weight)} kg</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ration.rows.map((row) => (
                  <tr key={row.key} className={row.recommended ? styles.rowHighlight : undefined}>
                    <td>
                      {row.label}
                      {row.recommended && <span className={styles.badge}>Conseillée</span>}
                      <br /><small>{row.hint}</small>
                    </td>
                    {row.cells.map((c, i) => (
                      <td key={i}>{c.grams} g/jour<br /><small>{c.kcal} kcal</small></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            Non stérilisé, au niveau d’activité {race.exercise ? 'conseillé' : 'normal'} : environ {ration.intact[0].grams} g pour la femelle et {ration.intact[1].grams} g pour le mâle.
            {w.kind === 'minimum' && ' Calcul fait au poids minimal du standard : un chien plus lourd a besoin de plus.'}
            {w.kind === 'observe' && ' Calcul fait au poids médian observé : si ton vétérinaire fixe un poids idéal plus bas, calcule la ration sur ce poids.'}
            {' '}Le chiot, la chienne gestante ou allaitante et le chien malade ont d’autres besoins : demande à ton vétérinaire.
          </p>
          {croquettes && (
            <p>
              Pour choisir les croquettes de ton {race.lower}, compare les {croquettes.count} recettes de notre sélection de{' '}
              <Link href={croquettes.href}>{croquettes.anchor}</Link> ({croquettes.range}) : composition, énergie et ration selon le poids, d’après les chiffres publiés par les fabricants.
            </p>
          )}
          <p>
            <Link href={calculatorHref(race)} className="btn btn--gold btn--arrow">
              <span>Calculer la ration de mon {race.lower}</span>
              <span className="btn__arrow"><ArrowIcon size={18} /></span>
            </Link>
          </p>
        </div>
      </section>

      {/* Caractère */}
      <section className={styles.section} aria-labelledby="caractere">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="caractere">{frenchTypo(`Caractère du ${race.lower}`)}</h2>
          <p>{race.temperament.text}</p>
          <p className={styles.note}>
            D’après le <Src href={race.temperament.url}>{race.temperament.source.replace(/^Standard/, 'standard')}</Src> ({race.fci.groupLabel}). Le standard décrit le chien idéal de la race : chaque chien a son propre caractère, façonné aussi par son éducation.
          </p>
        </div>
      </section>

      {/* Exercice */}
      <section className={styles.section} aria-labelledby="exercice">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="exercice">{frenchTypo(`Besoins d’exercice du ${race.lower}`)}</h2>
          {race.exercise ? (
            <p>
              {exerciseSentence(race)} Source : <Src href={race.exercise.url}>Royal Kennel Club, fiche de race</Src>. Répartis ce temps en plusieurs sorties et adapte-le à l’âge de ton chien, à la chaleur et à ses articulations.
            </p>
          ) : (
            <p>
              Le Royal Kennel Club, qui publie une durée d’exercice conseillée par race, ne référence pas le {race.lower} : nous n’avons pas trouvé de durée de référence publiée par un organisme officiel. Demande à ton vétérinaire le bon niveau d’activité pour ton chien.
            </p>
          )}
          <p>
            Pour des idées d’activités adaptées, lis notre guide sur{' '}
            <Link href="/blog/categorie/exercice">l’exercice du chien</Link>.
          </p>
        </div>
      </section>

      {/* Espérance de vie */}
      {l && (
        <section className={styles.section} aria-labelledby="esperance-de-vie">
          <div className={`${styles.narrow} ${styles.prose}`}>
            <h2 id="esperance-de-vie">{frenchTypo(`Espérance de vie du ${race.lower}`)}</h2>
            <p>{lifespanSentence(race)}</p>
            {l.measure !== 'categorie' && (
              <>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr><th scope="col">Étude</th><th scope="col">Pays</th><th scope="col">Mesure</th><th scope="col">Résultat</th></tr>
                    </thead>
                    <tbody>
                      {[l, ...l.others].map((s, i) => (
                        <tr key={i}>
                          <td><Src href={s.url}>{s.source}</Src></td>
                          <td>{s.country}</td>
                          <td>{measureLabel(s.measure)}</td>
                          <td>{fmtNum(s.value)} ans</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={styles.note}>
                  L’âge médian au décès et l’espérance de vie à la naissance ne se calculent pas de la même façon, et chaque étude porte sur une population différente : compare les ordres de grandeur, pas les décimales.
                  {l.variety && ` La valeur principale concerne le ${l.variety}.`}
                </p>
              </>
            )}
          </div>
        </section>
      )}

      {/* Maladies */}
      <section className={styles.section} aria-labelledby="maladies">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="maladies">{frenchTypo(`Maladies fréquentes du ${race.lower}`)}</h2>
          <p>
            Les affections ci-dessous sont celles que les études vétérinaires et les organismes de race relèvent le plus chez le {race.lower}. Elles ne toucheront pas forcément ton chien : parles-en à ton vétérinaire pour savoir quoi surveiller.
          </p>
          <ul className={styles.diseases}>
            {race.diseases.map((d) => (
              <li key={d.name} className={styles.disease}>
                <h3>{d.name}</h3>
                <p>{d.text}</p>
                <p className={styles.note}>Source : <Src href={d.url}>{d.source}</Src></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Articles sur cette race */}
      {raceArticles.length > 0 && (
        <section className={styles.section} aria-labelledby="articles">
          <div className={styles.container}>
            <h2 id="articles" className={`display ${styles.sectionTitle}`}>Articles sur <em>le {race.lower}</em></h2>
            <ul className={styles.cards}>
              {raceArticles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}`} className={styles.card}>
                    <span className={styles.cardTag}>{a.category || 'Article'}</span>
                    <span className={`${styles.cardName} ${styles.cardNameSm}`}>{frenchTypo(a.title)}</span>
                    <span className={styles.cardFacts}>{a.excerpt}</span>
                    <span className={styles.cardCta}>Lire l’article <ArrowIcon size={14} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Races proches */}
      <section className={styles.section} aria-labelledby="races-proches">
        <div className={styles.container}>
          <h2 id="races-proches" className={`display ${styles.sectionTitle}`}>Races <em>proches</em></h2>
          <ul className={styles.cards}>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={racePath(r)} className={styles.card}>
                  <span className={styles.cardTag}>{SIZE_LABELS[r.size]}</span>
                  <span className={styles.cardName}>{r.name}</span>
                  <span className={styles.cardFacts}>Mâle : {weightText(r, 'male')}</span>
                  <span className={styles.cardCta}>Voir la fiche <ArrowIcon size={14} /></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.count} style={{ marginTop: 24 }}>
            <Link href={RACES_PATH} className={styles.link}>Toutes les fiches races</Link>
          </p>
        </div>
      </section>

      {/* Questions fréquentes */}
      <section className={styles.section} aria-labelledby="faq">
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2 id="faq">{frenchTypo(`Questions fréquentes sur le ${race.lower}`)}</h2>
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
            {sources.map((s) => (
              <li key={s.url}><Src href={s.url}>{s.label}</Src></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.cta}>
            <span className={`eyebrow ${styles.ctaEyebrow}`}>Passe à l’action</span>
            <h2>La bonne ration <em>pour ton {race.lower}.</em></h2>
            <p>Indique son poids, son objectif et son activité : tu obtiens la quantité de croquettes à lui donner chaque jour. Gratuit, sans inscription.</p>
            <div className={styles.ctaButtons}>
              <Link href={calculatorHref(race)} className="btn btn--gold btn--arrow">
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
