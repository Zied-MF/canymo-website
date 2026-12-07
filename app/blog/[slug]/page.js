import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'
import { articles } from '@/data/articles/index'
import { CATEGORY_COLORS } from '@/data/categories'
import StructuredData from '@/components/StructuredData/StructuredData'
import ArticleHero from '@/components/ArticleHero/ArticleHero'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import styles from './page.module.css'
import Link from 'next/link'
import Image from 'next/image'
import { getArticleImage } from '@/data/articleImages'
import { frenchTypo, frenchTypoHeadings } from '@/lib/frenchTypography'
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

// Extracts FAQ { question, answer } pairs from the "Questions fréquentes" section
function extractFaqFromHtml(html) {
  const faqMatch = html.match(/<h2[^>]*>Questions fréquentes<\/h2>([\s\S]*?)(?:<h2|$)/i)
  if (!faqMatch) return []
  const section = faqMatch[1]
  return [...section.matchAll(/<h3>([\s\S]*?)<\/h3>[\s\S]*?<p>([\s\S]*?)<\/p>/g)].map(
    ([, q, a]) => ({
      question: q.replace(/<[^>]+>/g, '').trim(),
      answer: a.replace(/<[^>]+>/g, '').trim(),
    })
  )
}

// Converts "12 mars 2025" → "2025-03-12"
function toISODate(frenchDate) {
  const months = {
    janvier: '01', février: '02', mars: '03', avril: '04',
    mai: '05', juin: '06', juillet: '07', août: '08',
    septembre: '09', octobre: '10', novembre: '11', décembre: '12',
  }
  const parts = frenchDate.toLowerCase().split(' ')
  if (parts.length === 3) {
    return `${parts[2]}-${months[parts[1]] || '01'}-${parts[0].padStart(2, '0')}`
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
    processedHtml = frenchTypoHeadings(injectH2Ids(article.contentHtml))
    headings = extractHeadingsFromHtml(article.contentHtml).map((h) => ({ ...h, title: frenchTypo(h.title) }))
    faqItems = extractFaqFromHtml(article.contentHtml)
  } else if (article.content) {
    headings = extractHeadingsFromContent(article.content)
  }

  const isoDate = toISODate(article.date)
  const isoModified = article.updated || isoDate
  const updatedLabel = article.updated ? formatFrenchDate(article.updated) : null
  const image = getArticleImage(article.slug)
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
