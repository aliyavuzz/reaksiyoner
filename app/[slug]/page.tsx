import Link from 'next/link'
import { getAllArticles, getArticle } from '@/lib/articles'
import { format } from 'date-fns'
import { tr } from 'date-fns/locale'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return getAllArticles().map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  try {
    const article = await getArticle(slug)
    return { title: `${article.title} — Reaksiyoner`, description: article.excerpt }
  } catch {
    return { title: 'Reaksiyoner' }
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  let article
  try {
    article = await getArticle(slug)
  } catch {
    notFound()
  }

  return (
    <div className="page-container">
      <div className="article-page">
        <header className="article-header">
          <div className="article-category">{article.category}</div>
          <h1 className="article-title">{article.title}</h1>
          <p className="article-excerpt">{article.excerpt}</p>
          <div className="article-meta">
            <span>{article.author}</span>
            <span>{format(new Date(article.date), 'd MMMM yyyy', { locale: tr })}</span>
          </div>
        </header>

        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: article.contentHtml }}
        />

        <div className="article-back">
          <Link href="/">← Tüm yazılar</Link>
        </div>
      </div>
    </div>
  )
}
