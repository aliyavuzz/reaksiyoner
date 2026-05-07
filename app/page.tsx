import Link from 'next/link'
import { getAllArticles } from '@/lib/articles'
import { format } from 'date-fns'
import { tr } from 'date-fns/locale'

export default function HomePage() {
  const articles = getAllArticles()
  const [featured, ...rest] = articles

  return (
    <div className="page-container">
      {featured && (
        <section className="home-hero">
          <div className="home-hero-label">Öne Çıkan</div>
          <h1 className="home-hero-title">
            <Link href={`/${featured.slug}`}>{featured.title}</Link>
          </h1>
          <p className="home-hero-excerpt">{featured.excerpt}</p>
          <div className="home-hero-meta">
            <span className="category-badge">{featured.category}</span>
            <span>{featured.author}</span>
            <span>
              {format(new Date(featured.date), 'd MMMM yyyy', { locale: tr })}
            </span>
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="articles-section">
          <div className="articles-section-title">Son Yazılar</div>
          <div className="articles-grid">
            {rest.map(article => (
              <article key={article.slug} className="article-teaser">
                <div className="article-teaser-category">{article.category}</div>
                <h2 className="article-teaser-title">
                  <Link href={`/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="article-teaser-excerpt">{article.excerpt}</p>
                <div className="article-teaser-meta">
                  {article.author} &mdash;{' '}
                  {format(new Date(article.date), 'd MMMM yyyy', { locale: tr })}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
