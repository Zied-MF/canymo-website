import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'
import { articles } from '@/data/articles/index'
import { CATEGORY_COLORS, getHubByCategory, hubPath } from '@/data/categories'
import StructuredData from '@/components/StructuredData/StructuredData'
import ArticleHero from '@/components/ArticleHero/ArticleHero'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import styles from './page.module.css'
import Link from 'next/link'
import Image from 'next/image'
import { getArticleImage } from '@/data/articleImages'
import { frenchTypo, frenchTypoHeadings } from '@/lib/frenchTypography'
import { linkRaceMentions } from '@/lib/raceLinks'
import { linkAlimentMentions } from '@/lib/alimentLinks'
import { PawIcon, ArrowIcon } from '@/components/Icons/Icons'

const TableOfContents = dynamic(() => import('@/components/TableOfContents/TableOfContents'))

export async function generateStaticParams() {
  return articles.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = articles.find(a => a.slug === slug)
  if (!article) return {}
  const image = getArticleImage(slug)
  return {
    // seoTitle: shorter <title> for search results; the H1 keeps article.title
    title: frenchTypo(article.seoTitle || article.title),
    description: article.excerpt,
    alternates: {
      canonical: `https://www.canymo.com/blog/${slug}`,
    },
    openGraph: {
      type: 'article',
      publishedTime: toISODate(article.date),
      ...(article.updated && { modifiedTime: article.updated }),
      title: frenchTypo(article.seoTitle || article.title),
      description: article.excerpt,
      url: `https://www.canymo.com/blog/${slug}`,
      ...(image && { images: [{ url: `https://www.canymo.com${image.src}`, alt: image.alt }] }),
    },
  }
}

// Converts a heading text to a URL-safe id
function toId(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

// Injects id="..." on every <h2> in an HTML string
function injectH2Ids(html) {
  return html.replace(/<h2>(.*?)<\/h2>/g, (_, inner) => {
    const id = toId(inner.replace(/<[^>]+>/g, ''))
    return `<h2 id="${id}">${inner}</h2>`
  })
}

// Extracts { id, title } from an HTML string
function extractHeadingsFromHtml(html) {
  return [...html.matchAll(/<h2>(.*?)<\/h2>/g)].map(m => {
    const title = m[1].replace(/<[^>]+>/g, '')
    return { id: toId(title), title }
  })
}

// Extracts { id, title } from markdown-style content
function extractHeadingsFromContent(content) {
  return content
    .split('\n')
    .filter(l => l.trim().startsWith('## '))
    .map(l => {
      const title = l.trim().slice(3)
      return { id: toId(title), title }
    })
}

// Plain text of an HTML fragment (tags removed, common entities decoded, spaces collapsed)
function htmlToText(html) {
  return html
    // block-level tags become a space, inline tags (<a>, <strong>…) disappear
    .replace(/<\/?(?:p|div|br|li|ul|ol|table|thead|tbody|tr|td|th|h[1-6]|blockquote)\b[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;/g, '’')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

// Extracts FAQ { question, answer } pairs from the "Questions fréquentes" section.
// - the H2 may be longer ("Questions fréquentes sur l'alimentation BARF") and carry attributes;
// - an answer is everything between its <h3> and the next <h3> (several paragraphs, lists…).
function extractFaqFromHtml(html) {
  const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)]
  const faqH2 = h2s.find((m) => /^(questions fréquentes|faq)\b/i.test(htmlToText(m[1])))
  if (!faqH2) return []
  const start = faqH2.index + faqH2[0].length
  const next = html.slice(start).search(/<h2[\s>]/i)
  const section = next === -1 ? html.slice(start) : html.slice(start, start + next)
  const parts = section.split(/(<h3[^>]*>[\s\S]*?<\/h3>)/i)
  const items = []
  for (let i = 1; i < parts.length; i += 2) {
    const question = htmlToText(parts[i])
    const answer = htmlToText(parts[i + 1] || '')
    if (question && answer) items.push({ question, answer })
  }
  return items
}

// Converts "12 mars 2025" → "2025-03-12" (accepte "1er janvier 2027")
function toISODate(frenchDate) {
  const months = {
    janvier: '01', février: '02', mars: '03', avril: '04',
    mai: '05', juin: '06', juillet: '07', août: '08',
    septembre: '09', octobre: '10', novembre: '11', décembre: '12',
  }
  const parts = frenchDate.toLowerCase().split(' ')
  if (parts.length === 3) {
    return `${parts[2]}-${months[parts[1]] || '01'}-${parts[0].replace(/er$/, '').padStart(2, '0')}`
  }
  return frenchDate
}

// "2026-12-05" -> "5 décembre 2026"
function formatFrenchDate(iso) {
  const months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${months[m - 1]} ${y}`
}

function renderContent(raw) {
  const lines = raw.trim().split('\n')
  const elements = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i].trim()
    if (!line) { i++; continue }

    if (line.startsWith('## ')) {
      const title = line.slice(3)
      elements.push(<h2 key={i} id={toId(title)} className={styles.h2}>{title}</h2>)
    } else if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(<p key={i} className={styles.bold}>{line.slice(2, -2)}</p>)
    } else {
      const parts = line.split(/\*\*(.*?)\*\*/g)
      const jsx = parts.map((p, j) => j % 2 === 1 ? <strong key={j}>{p}</strong> : p)
      elements.push(<p key={i} className={styles.p}>{jsx}</p>)
    }
    i++
  }
  return elements
}

export default async function ArticlePage({ params }) {
  const { slug } = await params
  const article = articles.find(a => a.slug === slug)
  if (!article) notFound()

  const others = article.category
    ? articles.filter(a => a.slug !== article.slug && a.category === article.category).slice(0, 2)
    : []

  let headings = []
  let processedHtml = null
  let faqItems = []

  if (article.contentHtml) {
    // Première mention de chaque race et de chaque aliment → lien vers sa fiche
    processedHtml = frenchTypoHeadings(injectH2Ids(linkAlimentMentions(linkRaceMentions(article.contentHtml))))
    headings = extractHeadingsFromHtml(article.contentHtml).map((h) => ({ ...h, title: frenchTypo(h.title) }))
    faqItems = extractFaqFromHtml(article.contentHtml)
  } else if (article.content) {
    headings = extractHeadingsFromContent(article.content)
  }

  const isoDate = toISODate(article.date)
  const isoModified = article.updated || isoDate
  const updatedLabel = article.updated ? formatFrenchDate(article.updated) : null
  const image = getArticleImage(article.slug)
  const hub = getHubByCategory(article.category)
  const plainText = (article.contentHtml || article.content || '').replace(/<[^>]+>/g, ' ')
  const readingTime = Math.max(1, Math.round(plainText.split(/\s+/).filter(Boolean).length / 220))

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: { '@type': 'Organization', name: 'Canymo' },
    publisher: { '@type': 'Organization', name: 'Canymo', url: 'https://www.canymo.com' },
    datePublished: isoDate,
    dateModified: isoModified,
    url: `https://www.canymo.com/blog/${article.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.canymo.com/blog/${article.slug}`,
    },
    ...(image && { image: `https://www.canymo.com${image.src}` }),
  }

  const faqSchema = faqItems.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  } : null

  return (
    <div className={styles.page}>
      <StructuredData data={articleSchema} />
      {faqSchema && <StructuredData data={faqSchema} />}

      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Blog', href: '/blog' },
        ...(hub ? [{ label: hub.label, href: hubPath(hub) }] : []),
        { label: article.title, href: `/blog/${article.slug}` },
      ]} />

      {/* Article Header with sticky band */}
      <ArticleHero
        title={frenchTypo(article.title)}
        date={article.date}
        excerpt={article.excerpt}
        color={CATEGORY_COLORS[article.category] || article.color}
        image={image}
        category={article.category}
        categoryHref={hub ? hubPath(hub) : null}
        readingTime={readingTime}
        updated={updatedLabel}
      />

      {/* Article Body */}
      <article className={styles.article}>
        <div className={styles.articleWrapper}>
          {/* Sidebar TOC */}
          <aside className={styles.tocSidebar}>
            <TableOfContents headings={headings} />
          </aside>

          {/* Main content */}
          <div className={styles.articleMain}>
            <div className={styles.content}>
              {processedHtml
                ? <div dangerouslySetInnerHTML={{ __html: processedHtml }} className={styles.richContent} />
                : renderContent(article.content)
              }
            </div>

            <div className={styles.author}>
              <div className={styles.authorAvatar}><PawIcon size={22} /></div>
              <div>
                <strong>L'équipe Canymo</strong>
                <p>Passionnés de santé canine, on écrit pour t'aider à faire les bons choix pour ton compagnon.</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <div className={styles.cta}>
            <span className={`eyebrow ${styles.ctaEyebrow}`}>Passe à l'action</span>
            <h2>Un programme sur-mesure <em>pour ton chien.</em></h2>
            <p>Nutrition, exercice et suivi adaptés à sa race, son âge et son poids. 100 % gratuit.</p>
            <div className={styles.ctaButtons}>
              <a href="https://app.canymo.com" className="btn btn--gold btn--arrow">
                <span>Essayer gratuitement</span>
                <span className="btn__arrow"><ArrowIcon size={18} /></span>
              </a>
              <Link href="/calculateur-ration-chien" className="btn btn--ghost-light btn--plain">Calculer sa ration</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other articles */}
      {others.length > 0 && (
        <section className={styles.others}>
          <div className={styles.othersContainer}>
            <span className="eyebrow">Continuer la lecture</span>
            <h2 className={`display ${styles.othersTitle}`}>À lire <em>aussi</em></h2>
            <div className={styles.othersGrid}>
              {others.map(a => {
                const otherImage = getArticleImage(a.slug)
                return (
                <Link key={a.slug} href={`/blog/${a.slug}`} className={styles.otherCard}>
                  <div className={styles.otherImg} style={{ background: CATEGORY_COLORS[a.category] || a.color }}>
                    {otherImage && (
                      <Image
                        src={otherImage.src}
                        alt={otherImage.alt}
                        fill
                        sizes="(max-width: 640px) calc(100vw - 48px), 540px"
                        quality={55}
                        className={styles.otherPhoto}
                        style={{ objectPosition: otherImage.position }}
                      />
                    )}
                  </div>
                  <div className={styles.otherBody}>
                    <span className={styles.otherDate}>{a.date}</span>
                    <h3 className={styles.otherTitle}>{a.title}</h3>
                    <span className={styles.otherCta}>Lire l'article <ArrowIcon size={14} /></span>
                  </div>
                </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
