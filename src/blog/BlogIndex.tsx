import { useEffect, useMemo, useState } from 'react'
import { useI18n } from '../i18n/I18nContext'
import type { MessageKey } from '../i18n'
import { currentSearch, hrefFor, navigateTo } from '../lib/router'
import { KeywordHeatmap } from './KeywordHeatmap'
import { buildKeywordHeatmap, normalizeKeyword, rankPostsByKeyword } from './keywords'
import { allCategories, listLocalizedPosts } from './posts'
import type { BlogCategory } from './types'
import './blog.css'

type Props = {
  onOpenPost: (slug: string) => void
}

function formatDate(iso: string, lang: string) {
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString(lang, { year: 'numeric', month: 'short', day: 'numeric' })
}

function categoryKey(category: string): MessageKey {
  if (category === 'fibonacci') return 'blogCatFibonacci'
  if (category === 'trading') return 'blogCatTrading'
  return 'blogCatRules'
}

function readKeywordParam() {
  return currentSearch().get('keyword')?.trim() ?? ''
}

function postHref(slug: string, keyword: string) {
  return keyword ? `/blog/${slug}?keyword=${encodeURIComponent(keyword)}` : `/blog/${slug}`
}

function writeKeywordParam(keyword: string) {
  const params = currentSearch()
  if (keyword) params.set('keyword', keyword)
  else params.delete('keyword')
  const query = params.toString()
  navigateTo(query ? `/blog?${query}` : '/blog')
}

export function BlogIndex({ onOpenPost }: Props) {
  const { lang, tx } = useI18n()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'all' | BlogCategory>('all')
  const [keyword, setKeyword] = useState(readKeywordParam)
  const posts = useMemo(() => listLocalizedPosts(lang), [lang])
  const heatmap = useMemo(() => buildKeywordHeatmap(lang), [lang])
  const categories = allCategories()

  useEffect(() => {
    const sync = () => setKeyword(readKeywordParam())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const applyKeyword = (next: string) => {
    const value = next.trim()
    setKeyword(value)
    writeKeywordParam(value)
    if (value && window.matchMedia('(max-width: 860px)').matches) {
      window.requestAnimationFrame(() => {
        document.getElementById('blog-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }

  const filtered = useMemo(() => {
    const scoped = posts.filter((post) => {
      if (category !== 'all' && post.category !== category) return false
      const haystack = `${post.title} ${post.excerpt} ${post.tags.join(' ')}`.toLowerCase()
      return haystack.includes(query.trim().toLowerCase())
    })
    if (!keyword) return scoped.map((post) => ({ ...post, relevance: 0 }))
    const ranked = rankPostsByKeyword(scoped, keyword)
    const active = heatmap.find(
      (term) => term.label === keyword || term.id === normalizeKeyword(keyword),
    )
    if (!active) return ranked
    return rankPostsByKeyword(scoped, active.label)
  }, [posts, category, query, keyword, heatmap])

  return (
    <section className="blog-index">
      <header className="blog-hero card">
        <p className="eyebrow">{tx('blogEyebrow')}</p>
        <h1>{tx('blogTitle')}</h1>
        <p className="muted">{tx('blogLead')}</p>
        <div className="blog-toolbar">
          <label className="blog-search">
            <span>{tx('blogSearch')}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={tx('blogSearchPlaceholder')}
              data-testid="blog-search"
            />
          </label>
          <div className="blog-filters" role="group" aria-label={tx('blogFilterLabel')} data-testid="blog-filters">
            <button
              type="button"
              className={category === 'all' ? 'choice active' : 'choice'}
              onClick={() => setCategory('all')}
              data-testid="blog-filter-all"
            >
              {tx('blogAllCategories')}
            </button>
            {categories.map((id) => (
              <button
                key={id}
                type="button"
                className={category === id ? 'choice active' : 'choice'}
                onClick={() => setCategory(id as BlogCategory)}
                data-testid={`blog-filter-${id}`}
              >
                {tx(categoryKey(id))}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="blog-layout">
        <KeywordHeatmap
          terms={heatmap}
          activeKeyword={keyword}
          matchCount={filtered.length}
          onSelect={applyKeyword}
          onClear={() => applyKeyword('')}
        />

        {filtered.length === 0 ? (
          <p className="muted" id="blog-results" data-testid="blog-empty">
            {tx('blogEmpty')}
          </p>
        ) : (
          <div className="blog-grid" id="blog-results" data-testid="blog-grid">
            {filtered.map((post) => (
              <article key={post.slug} className="card blog-card">
                <div className="blog-card-meta">
                  <span className="blog-pill">{tx(categoryKey(post.category))}</span>
                  <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
                  <span>
                    {post.readingMinutes} {tx('blogMinRead')}
                  </span>
                </div>
                <h2>
                  <a
                    href={hrefFor(postHref(post.slug, keyword))}
                    onClick={(event) => {
                      event.preventDefault()
                      onOpenPost(post.slug)
                    }}
                  >
                    {post.title}
                  </a>
                </h2>
                <p>{post.excerpt}</p>
                <div className="blog-tags">
                  {post.tags.map((tag) => (
                    <span key={tag} className="blog-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                {post.fallback && <p className="muted blog-fallback">{tx('blogFallback')}</p>}
                <a
                  className="primary blog-read"
                  href={hrefFor(postHref(post.slug, keyword))}
                  onClick={(event) => {
                    event.preventDefault()
                    onOpenPost(post.slug)
                  }}
                  data-testid={`blog-open-${post.slug}`}
                >
                  {tx('blogReadMore')}
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
