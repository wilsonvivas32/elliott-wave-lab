import type { Lang } from '../types'
import { parseFrontmatter, readingMinutes, toFrontmatter } from './frontmatter'
import type { BlogPostSummary, LocalizedPost } from './types'

const modules = import.meta.glob('../content/blog/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parsePath(path: string): { slug: string; lang: Lang } | null {
  const match = path.match(/\/content\/blog\/([^/]+)\/(en|es|fr|pt)\.md$/)
  if (!match) return null
  return { slug: match[1], lang: match[2] as Lang }
}

function loadCatalog(): BlogPostSummary[] {
  const bySlug = new Map<string, BlogPostSummary>()

  for (const [path, raw] of Object.entries(modules)) {
    const parsed = parsePath(path)
    if (!parsed) continue
    const { data, body } = parseFrontmatter(raw)
    const meta = toFrontmatter(data, parsed.slug)
    const existing = bySlug.get(parsed.slug) ?? {
      slug: parsed.slug,
      date: meta.date,
      category: meta.category,
      tags: meta.tags,
      practice: meta.practice,
      locales: {},
    }
    existing.locales[parsed.lang] = { ...meta, body, readingMinutes: readingMinutes(body) }
    if (parsed.lang === 'en') {
      existing.date = meta.date
      existing.category = meta.category
      existing.tags = meta.tags
      existing.practice = meta.practice
    }
    bySlug.set(parsed.slug, existing)
  }

  return [...bySlug.values()].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

const catalog = loadCatalog()

export function listPosts(): BlogPostSummary[] {
  return catalog
}

export function listSlugs(): string[] {
  return catalog.map((post) => post.slug)
}

export function getPost(slug: string, lang: Lang): LocalizedPost | null {
  const entry = catalog.find((post) => post.slug === slug)
  if (!entry) return null
  const localized = entry.locales[lang] ?? entry.locales.en
  if (!localized) return null
  const usedLang = entry.locales[lang] ? lang : 'en'
  return {
    slug: entry.slug,
    lang: usedLang,
    fallback: usedLang !== lang,
    title: localized.title,
    excerpt: localized.excerpt,
    description: localized.description,
    seoTitle: localized.seoTitle,
    date: localized.date || entry.date,
    category: localized.category || entry.category,
    tags: localized.tags.length ? localized.tags : entry.tags,
    practice: localized.practice || entry.practice,
    body: localized.body,
    readingMinutes: localized.readingMinutes,
  }
}

export function listLocalizedPosts(lang: Lang): LocalizedPost[] {
  return catalog
    .map((post) => getPost(post.slug, lang))
    .filter((post): post is LocalizedPost => Boolean(post))
}

export function localizeSummary(post: BlogPostSummary, lang: Lang) {
  const localized = post.locales[lang] ?? post.locales.en
  return {
    slug: post.slug,
    date: localized?.date ?? post.date,
    category: localized?.category ?? post.category,
    tags: localized?.tags.length ? localized.tags : post.tags,
    practice: localized?.practice ?? post.practice,
    title: localized?.title ?? post.slug,
    excerpt: localized?.excerpt ?? '',
    readingMinutes: localized?.readingMinutes ?? 1,
    fallback: !post.locales[lang] && Boolean(post.locales.en),
  }
}

export function allCategories(): string[] {
  return [...new Set(catalog.map((post) => post.category))]
}
