import { useEffect, useMemo } from 'react'
import { useI18n } from '../i18n/I18nContext'
import type { MessageKey } from '../i18n'
import { hrefFor } from '../lib/router'
import { renderMarkdown } from './markdown'
import { getPost } from './posts'
import { applyPageSeo } from './seo'
import type { PracticeTarget } from './types'
import './blog.css'

type Props = {
  slug: string
  onBack: () => void
  onPractice: (target: PracticeTarget) => void
}

function formatDate(iso: string, lang: string) {
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString(lang, { year: 'numeric', month: 'long', day: 'numeric' })
}

function categoryKey(category: string): MessageKey {
  if (category === 'fibonacci') return 'blogCatFibonacci'
  if (category === 'trading') return 'blogCatTrading'
  return 'blogCatRules'
}

export function BlogPost({ slug, onBack, onPractice }: Props) {
  const { lang, tx } = useI18n()
  const post = useMemo(() => getPost(slug, lang), [slug, lang])
  const html = useMemo(() => (post ? renderMarkdown(post.body) : ''), [post])

  useEffect(() => {
    if (!post) {
      applyPageSeo(
        {
          kind: 'post',
          slug,
          title: tx('blogNotFound'),
          seoTitle: tx('blogNotFound'),
          description: tx('blogNotFoundLead'),
          date: '',
          inLanguage: lang,
          keywords: tx('blogTitle'),
        },
        lang,
      )
      return
    }
    applyPageSeo(
      {
        kind: 'post',
        slug: post.slug,
        title: post.title,
        seoTitle: post.seoTitle || post.title,
        description: post.description || post.excerpt,
        date: post.date,
        inLanguage: post.lang,
        keywords: post.tags.join(', '),
      },
      lang,
    )
  }, [post, tx, lang, slug])

  if (!post) {
    return (
      <section className="card blog-article">
        <h1>{tx('blogNotFound')}</h1>
        <p className="muted">{tx('blogNotFoundLead')}</p>
        <a
          className="ghost"
          href={hrefFor('/blog')}
          onClick={(event) => {
            event.preventDefault()
            onBack()
          }}
        >
          {tx('blogBack')}
        </a>
      </section>
    )
  }

  return (
    <article className="card blog-article" data-testid="blog-post">
      <a
        className="blog-back"
        href={hrefFor('/blog')}
        onClick={(event) => {
          event.preventDefault()
          onBack()
        }}
        data-testid="blog-back"
      >
        ← {tx('blogBack')}
      </a>
      <div className="blog-card-meta">
        <span className="blog-pill">{tx(categoryKey(post.category))}</span>
        <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
        <span>
          {post.readingMinutes} {tx('blogMinRead')}
        </span>
      </div>
      <h1>{post.title}</h1>
      <p className="blog-deck">{post.excerpt}</p>
      {post.fallback && <p className="hint">{tx('blogFallback')}</p>}
      <div className="blog-tags">
        {post.tags.map((tag) => (
          <span key={tag} className="blog-tag">
            {tag}
          </span>
        ))}
      </div>
      <div className="blog-prose" dangerouslySetInnerHTML={{ __html: html }} />
      <aside className="blog-cta">
        <p className="eyebrow">{tx('blogPracticeEyebrow')}</p>
        <h2>{tx('blogPractice')}</h2>
        <p className="muted">{tx('blogPracticeLead')}</p>
        <button type="button" className="primary" onClick={() => onPractice(post.practice)} data-testid="blog-practice">
          {post.practice === 'drill' ? tx('navDrill') : tx('blogPracticeCta')}
        </button>
      </aside>
    </article>
  )
}
