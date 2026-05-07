import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const articlesDir = path.join(process.cwd(), 'content/articles')

export interface ArticleMeta {
  slug: string
  title: string
  date: string
  author: string
  excerpt: string
  category: string
}

export interface Article extends ArticleMeta {
  contentHtml: string
}

export function getAllArticles(): ArticleMeta[] {
  const files = fs.readdirSync(articlesDir)
  const articles = files
    .filter(f => f.endsWith('.md'))
    .map(filename => {
      const slug = filename.replace(/\.md$/, '')
      const fullPath = path.join(articlesDir, filename)
      const { data } = matter(fs.readFileSync(fullPath, 'utf8'))
      return {
        slug,
        title: data.title ?? '',
        date: data.date ?? '',
        author: data.author ?? '',
        excerpt: data.excerpt ?? '',
        category: data.category ?? '',
      } as ArticleMeta
    })
  return articles.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export async function getArticle(slug: string): Promise<Article> {
  const fullPath = path.join(articlesDir, `${slug}.md`)
  const raw = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(raw)
  const processed = await remark().use(html).process(content)
  return {
    slug,
    title: data.title ?? '',
    date: data.date ?? '',
    author: data.author ?? '',
    excerpt: data.excerpt ?? '',
    category: data.category ?? '',
    contentHtml: processed.toString(),
  }
}
