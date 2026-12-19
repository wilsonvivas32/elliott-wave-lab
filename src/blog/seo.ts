import type { Lang } from '../types'
import { readUrlLang } from '../lib/langUrl'
import {
  OG_LOCALES,
  SEO_LANGS,
  SITE_AUTHOR,
  SITE_ORIGIN,
  canonicalUrl,
  hreflangLinks,
  pageTitle,
  seoCopy,
} from '../seo/site'

export type SeoRoute =
  | { kind: 'home' }
  | { kind: 'blog' }
  | { kind: 'contact' }
  | { kind: 'post'; slug: string; title: string; description: string; date: string; inLanguage: Lang }

type JsonLd = Record<string, unknown>

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value)
}

function upsertLink(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('link')
    document.head.appendChild(element)
  }
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value)
}

function setJsonLd(data: JsonLd | JsonLd[]) {
  let script = document.getElementById('seo-jsonld') as HTMLScriptElement | null
  if (!script) {
    script = document.createElement('script')
    script.id = 'seo-jsonld'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

function publisher() {
  return {
    '@type': 'Organization',
    name: 'Elliott Wave DNA Lab',
    url: `${SITE_ORIGIN}/`,
  }
}

function jsonLdFor(route: SeoRoute, lang: Lang, path: string, description: string): JsonLd | JsonLd[] {
  const url = canonicalUrl(path, readUrlLang())
  if (route.kind === 'home') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: seoCopy(lang).siteName,
        url: `${SITE_ORIGIN}/`,
        description,
        inLanguage: SEO_LANGS,
        publisher: publisher(),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'EducationalApplication',
        name: seoCopy(lang).siteName,
        url: `${SITE_ORIGIN}/`,
        description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        inLanguage: SEO_LANGS,
        author: { '@type': 'Person', name: SITE_AUTHOR },
        publisher: publisher(),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ]
  }
  if (route.kind === 'blog') {
    return {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: seoCopy(lang).blogTitle,
      url,
      description,
      inLanguage: lang,
      publisher: publisher(),
    }
  }
  if (route.kind === 'contact') {
    return {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: seoCopy(lang).contactTitle,
      url,
      description,
      inLanguage: lang,
      publisher: publisher(),
    }
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: route.title,
    description: route.description,
    datePublished: route.date,
    author: { '@type': 'Person', name: SITE_AUTHOR },
    publisher: publisher(),
    mainEntityOfPage: url,
    inLanguage: route.inLanguage,
    url,
  }
}

function pathFor(route: SeoRoute): string {
  if (route.kind === 'blog') return '/blog'
  if (route.kind === 'contact') return '/contact'
  if (route.kind === 'post') return `/blog/${route.slug}`
  return '/'
}

export function applyPageSeo(route: SeoRoute, lang: Lang) {
  const copy = seoCopy(lang)
  const path = pathFor(route)
  const urlLang = readUrlLang()
  let description = copy.homeDescription
  let documentTitle = copy.homeTitle

  if (route.kind === 'blog') {
    description = copy.blogDescription
    documentTitle = pageTitle(copy.blogTitle, lang)
  } else if (route.kind === 'contact') {
    description = copy.contactDescription
    documentTitle = pageTitle(copy.contactTitle, lang)
  } else if (route.kind === 'post') {
    description = route.description
    documentTitle = pageTitle(route.title, lang)
  }

  const canonical = canonicalUrl(path, urlLang)
  document.documentElement.lang = lang
  document.title = documentTitle

  upsertMeta('meta[name="description"]', { name: 'description', content: description })
  upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonical })

  for (const alternate of hreflangLinks(path)) {
    upsertLink(`link[rel="alternate"][hreflang="${alternate.hreflang}"]`, {
      rel: 'alternate',
      hreflang: alternate.hreflang,
      href: alternate.href,
    })
  }

  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: documentTitle })
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: route.kind === 'post' ? 'article' : 'website' })
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: copy.siteName })
  upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: OG_LOCALES[lang] })

  document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((node) => node.remove())
  for (const other of SEO_LANGS) {
    if (other === lang) continue
    const meta = document.createElement('meta')
    meta.setAttribute('property', 'og:locale:alternate')
    meta.setAttribute('content', OG_LOCALES[other])
    document.head.appendChild(meta)
  }

  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary' })
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: documentTitle })
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })

  setJsonLd(jsonLdFor(route, lang, path, description))
}
