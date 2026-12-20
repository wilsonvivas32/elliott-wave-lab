import type { Lang } from '../types'
import { t, type MessageKey } from '../i18n'
import { readUrlLang } from '../lib/langUrl'
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  OG_LOCALES,
  ROBOTS_CONTENT,
  SEO_LANGS,
  SITE_AUTHOR,
  SITE_NAME,
  SITE_ORIGIN,
  canonicalUrl,
  hreflangLinks,
  ogImageUrl,
  pageSeoFields,
  seoCopy,
} from '../seo/site'

export type SeoRoute =
  | { kind: 'home' }
  | { kind: 'blog' }
  | { kind: 'contact' }
  | { kind: 'campaign' }
  | { kind: 'drill' }
  | {
      kind: 'post'
      slug: string
      title: string
      seoTitle?: string
      description: string
      date: string
      inLanguage: Lang
      keywords?: string
    }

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
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/favicon.svg`,
  }
}

function author() {
  return { '@type': 'Person', name: SITE_AUTHOR }
}

function faqEntities(lang: Lang) {
  return [1, 2, 3, 4, 5, 6].map((index) => ({
    '@type': 'Question',
    name: t(lang, `homeFaq${index}Q` as MessageKey),
    acceptedAnswer: {
      '@type': 'Answer',
      text: t(lang, `homeFaq${index}A` as MessageKey),
    },
  }))
}

function breadcrumbs(path: string, lang: Lang, leafName: string): JsonLd {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: seoCopy(lang).siteName,
      item: canonicalUrl('/', readUrlLang()),
    },
  ]
  if (path.startsWith('/blog/') && path !== '/blog') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: seoCopy(lang).blogTitle,
      item: canonicalUrl('/blog', readUrlLang()),
    })
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: leafName,
      item: canonicalUrl(path, readUrlLang()),
    })
  } else if (path !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: leafName,
      item: canonicalUrl(path, readUrlLang()),
    })
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }
}

function jsonLdFor(route: SeoRoute, lang: Lang, path: string, title: string, description: string, keywords: string): JsonLd[] {
  const url = canonicalUrl(path, readUrlLang())
  const image = ogImageUrl()
  if (route.kind === 'home') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: `${SITE_ORIGIN}/`,
        description,
        inLanguage: SEO_LANGS,
        keywords,
        author: author(),
        publisher: publisher(),
      },
      {
        '@context': 'https://schema.org',
        '@type': ['WebApplication', 'EducationalApplication'],
        name: SITE_NAME,
        url: `${SITE_ORIGIN}/`,
        description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        inLanguage: SEO_LANGS,
        keywords,
        author: author(),
        publisher: publisher(),
        image,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: faqEntities(lang),
      },
    ]
  }
  if (route.kind === 'blog') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: title,
        url,
        description,
        inLanguage: lang,
        keywords,
        author: author(),
        publisher: publisher(),
        image,
      },
      breadcrumbs(path, lang, title),
    ]
  }
  if (route.kind === 'contact') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: title,
        url,
        description,
        inLanguage: lang,
        keywords,
        publisher: publisher(),
      },
      breadcrumbs(path, lang, title),
    ]
  }
  if (route.kind === 'campaign' || route.kind === 'drill') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': ['WebApplication', 'EducationalApplication'],
        name: title,
        url,
        description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        inLanguage: lang,
        keywords,
        author: author(),
        publisher: publisher(),
        image,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      breadcrumbs(path, lang, title),
    ]
  }
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: route.title,
      description: route.description,
      datePublished: route.date,
      dateModified: route.date,
      author: author(),
      publisher: publisher(),
      mainEntityOfPage: url,
      inLanguage: route.inLanguage,
      keywords: route.keywords || keywords,
      image,
      url,
    },
    breadcrumbs(path, lang, route.title),
  ]
}

function pathFor(route: SeoRoute): string {
  if (route.kind === 'blog') return '/blog'
  if (route.kind === 'contact') return '/contact'
  if (route.kind === 'campaign') return '/campaign'
  if (route.kind === 'drill') return '/drill'
  if (route.kind === 'post') return `/blog/${route.slug}`
  return '/'
}

export function applyPageSeo(route: SeoRoute, lang: Lang) {
  const copy = seoCopy(lang)
  const path = pathFor(route)
  const urlLang = readUrlLang()
  const page = route.kind === 'post' ? null : pageSeoFields(route.kind, lang)
  const description = route.kind === 'post' ? route.description : page!.description
  const documentTitle = route.kind === 'post' ? route.seoTitle || route.title : page!.title
  const keywords = route.kind === 'post' ? route.keywords || copy.blogKeywords : page!.keywords

  const canonical = canonicalUrl(path, urlLang)
  const image = ogImageUrl()
  document.documentElement.lang = lang
  document.title = documentTitle

  upsertMeta('meta[name="description"]', { name: 'description', content: description })
  upsertMeta('meta[name="keywords"]', { name: 'keywords', content: keywords })
  upsertMeta('meta[name="robots"]', { name: 'robots', content: ROBOTS_CONTENT })
  upsertMeta('meta[name="author"]', { name: 'author', content: SITE_AUTHOR })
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
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
  upsertMeta('meta[property="og:image:width"]', { property: 'og:image:width', content: String(OG_IMAGE_WIDTH) })
  upsertMeta('meta[property="og:image:height"]', { property: 'og:image:height', content: String(OG_IMAGE_HEIGHT) })
  upsertMeta('meta[property="og:image:alt"]', {
    property: 'og:image:alt',
    content: 'Elliott Wave Lab by Wilson Vivas',
  })

  document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((node) => node.remove())
  for (const other of SEO_LANGS) {
    if (other === lang) continue
    const meta = document.createElement('meta')
    meta.setAttribute('property', 'og:locale:alternate')
    meta.setAttribute('content', OG_LOCALES[other])
    document.head.appendChild(meta)
  }

  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: documentTitle })
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })
  upsertMeta('meta[name="twitter:image:alt"]', {
    name: 'twitter:image:alt',
    content: 'Elliott Wave Lab by Wilson Vivas',
  })

  setJsonLd(jsonLdFor(route, lang, path, documentTitle, description, keywords))
}
