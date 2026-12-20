import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const SITE_ORIGIN = 'https://www.elliot-wave-lab.com'
const SITE_AUTHOR = 'Wilson Vivas'
const SITE_NAME = 'Elliott Wave Lab'
const OG_IMAGE = `${SITE_ORIGIN}/og-image.png`
const ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1'
const LANGS = ['en', 'es', 'fr', 'pt']
const OG_LOCALES = { en: 'en_US', es: 'es_ES', fr: 'fr_FR', pt: 'pt_BR' }
const copy = JSON.parse(readFileSync(join('src', 'seo', 'copy.json'), 'utf8'))

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function parseScalar(raw) {
  const value = raw.trim()
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    return value.slice(1, -1)
  }
  return value
}

function parseFrontmatter(raw) {
  const text = raw.replace(/^\uFEFF/, '')
  if (!text.startsWith('---')) return {}
  const end = text.indexOf('\n---', 3)
  if (end < 0) return {}
  const data = {}
  for (const line of text.slice(3, end).trim().split('\n')) {
    const pair = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (!pair) continue
    data[pair[1]] = parseScalar(pair[2])
  }
  return data
}

function extractI18nString(source, key) {
  const match = source.match(new RegExp(`${key}:\\s*(?:\\n\\s*)?'((?:\\\\'|[^'])*)'`))
  if (!match) throw new Error(`Missing i18n key ${key}`)
  return match[1].replaceAll("\\'", "'")
}

function loadFaq(lang) {
  const source = readFileSync(join('src', 'i18n', `${lang}.ts`), 'utf8')
  return [1, 2, 3, 4, 5, 6].map((index) => ({
    q: extractI18nString(source, `homeFaq${index}Q`),
    a: extractI18nString(source, `homeFaq${index}A`),
  }))
}

function loadPosts() {
  const blogRoot = join('src', 'content', 'blog')
  return readdirSync(blogRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const slug = entry.name
      const locales = {}
      for (const lang of LANGS) {
        try {
          const raw = readFileSync(join(blogRoot, slug, `${lang}.md`), 'utf8')
          const data = parseFrontmatter(raw)
          locales[lang] = {
            title: data.title || slug,
            seoTitle: data.seoTitle || data.title || slug,
            description: data.description || data.excerpt || '',
            date: data.date || '2026-12-19',
            tags: data.tags || '',
          }
        } catch {
          // Optional translation.
        }
      }
      const fallback = locales.en ?? Object.values(locales)[0]
      return {
        slug,
        date: fallback?.date || '2026-12-19',
        locales,
      }
    })
    .filter((post) => post.locales.en || Object.keys(post.locales).length > 0)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

function absoluteUrl(path, lang) {
  const normalized = !path || path === '/' ? '/' : path.replace(/\/$/, '')
  const url = new URL(normalized === '/' ? '/' : normalized, `${SITE_ORIGIN}/`)
  if (lang) url.searchParams.set('lang', lang)
  return url.toString()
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

function breadcrumbs(path, lang, leafName) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: copy[lang].siteName,
      item: absoluteUrl('/'),
    },
  ]
  if (path.startsWith('/blog/') && path !== '/blog') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: copy[lang].blogTitle,
      item: absoluteUrl('/blog'),
    })
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: leafName,
      item: absoluteUrl(path),
    })
  } else if (path !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: leafName,
      item: absoluteUrl(path),
    })
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }
}

function jsonLdFor(route, lang) {
  const localized = copy[lang]
  const path = route.path
  const url = absoluteUrl(path)
  if (route.kind === 'home') {
    const faq = loadFaq(lang)
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: `${SITE_ORIGIN}/`,
        description: localized.homeDescription,
        inLanguage: LANGS,
        keywords: localized.homeKeywords,
        author: author(),
        publisher: publisher(),
      },
      {
        '@context': 'https://schema.org',
        '@type': ['WebApplication', 'EducationalApplication'],
        name: SITE_NAME,
        url: `${SITE_ORIGIN}/`,
        description: localized.homeDescription,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        inLanguage: LANGS,
        keywords: localized.homeKeywords,
        author: author(),
        publisher: publisher(),
        image: OG_IMAGE,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ]
  }
  if (route.kind === 'blog') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: localized.blogTitle,
        url: absoluteUrl('/blog'),
        description: localized.blogDescription,
        inLanguage: lang,
        keywords: localized.blogKeywords,
        author: author(),
        publisher: publisher(),
        image: OG_IMAGE,
      },
      breadcrumbs('/blog', lang, localized.blogTitle),
    ]
  }
  if (route.kind === 'contact') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: localized.contactTitle,
        url: absoluteUrl('/contact'),
        description: localized.contactDescription,
        inLanguage: lang,
        keywords: localized.contactKeywords,
        publisher: publisher(),
      },
      breadcrumbs('/contact', lang, localized.contactTitle),
    ]
  }
  if (route.kind === 'campaign' || route.kind === 'drill') {
    const title = route.kind === 'campaign' ? localized.campaignTitle : localized.drillTitle
    const description = route.kind === 'campaign' ? localized.campaignDescription : localized.drillDescription
    const keywords = route.kind === 'campaign' ? localized.campaignKeywords : localized.drillKeywords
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
        image: OG_IMAGE,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      breadcrumbs(path, lang, title),
    ]
  }
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: route.headline || route.title,
      description: route.description,
      datePublished: route.date,
      dateModified: route.date,
      author: author(),
      publisher: publisher(),
      mainEntityOfPage: url,
      inLanguage: lang,
      keywords: route.keywords || localized.blogKeywords,
      image: OG_IMAGE,
      url,
    },
    breadcrumbs(path, lang, route.headline || route.title),
  ]
}

function seoFor(route, lang = 'en') {
  const localized = copy[lang]
  if (route.kind === 'home') {
    return {
      lang,
      path: '/',
      title: localized.homeTitle,
      description: localized.homeDescription,
      keywords: localized.homeKeywords,
      ogType: 'website',
    }
  }
  if (route.kind === 'blog') {
    return {
      lang,
      path: '/blog',
      title: localized.blogTitle,
      description: localized.blogDescription,
      keywords: localized.blogKeywords,
      ogType: 'website',
    }
  }
  if (route.kind === 'contact') {
    return {
      lang,
      path: '/contact',
      title: localized.contactTitle,
      description: localized.contactDescription,
      keywords: localized.contactKeywords,
      ogType: 'website',
    }
  }
  if (route.kind === 'campaign') {
    return {
      lang,
      path: '/campaign',
      title: localized.campaignTitle,
      description: localized.campaignDescription,
      keywords: localized.campaignKeywords,
      ogType: 'website',
    }
  }
  if (route.kind === 'drill') {
    return {
      lang,
      path: '/drill',
      title: localized.drillTitle,
      description: localized.drillDescription,
      keywords: localized.drillKeywords,
      ogType: 'website',
    }
  }
  return {
    lang,
    path: `/blog/${route.slug}`,
    title: route.seoTitle || route.title,
    description: route.description,
    keywords: route.keywords || localized.blogKeywords,
    ogType: 'article',
  }
}

function seoTags(route, lang = 'en') {
  const seo = seoFor(route, lang)
  const canonical = absoluteUrl(seo.path)
  const alternates = [
    ...LANGS.map((code) => `    <link rel="alternate" hreflang="${code}" href="${escapeHtml(absoluteUrl(seo.path, code))}" />`),
    `    <link rel="alternate" hreflang="x-default" href="${escapeHtml(absoluteUrl(seo.path))}" />`,
  ]
  const localeAlternates = LANGS.filter((code) => code !== lang).map(
    (code) => `    <meta property="og:locale:alternate" content="${OG_LOCALES[code]}" />`,
  )
  const jsonLd = JSON.stringify(
    jsonLdFor(
      {
        ...route,
        path: seo.path,
        headline: route.title,
        description: seo.description,
        date: route.date,
        keywords: seo.keywords,
      },
      lang,
    ),
  ).replaceAll('<', '\\u003c')

  return [
    `    <meta name="description" content="${escapeHtml(seo.description)}" />`,
    `    <meta name="keywords" content="${escapeHtml(seo.keywords)}" />`,
    `    <meta name="robots" content="${ROBOTS}" />`,
    `    <meta name="author" content="${SITE_AUTHOR}" />`,
    `    <link rel="canonical" href="${escapeHtml(canonical)}" />`,
    ...alternates,
    `    <meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `    <meta property="og:type" content="${seo.ogType}" />`,
    `    <meta property="og:site_name" content="${escapeHtml(copy[lang].siteName)}" />`,
    `    <meta property="og:locale" content="${OG_LOCALES[lang]}" />`,
    ...localeAlternates,
    `    <meta property="og:image" content="${OG_IMAGE}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="Elliott Wave Lab by Wilson Vivas" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `    <meta name="twitter:image" content="${OG_IMAGE}" />`,
    `    <meta name="twitter:image:alt" content="Elliott Wave Lab by Wilson Vivas" />`,
    `    <script type="application/ld+json" id="seo-jsonld">${jsonLd}</script>`,
    `    <title>${escapeHtml(seo.title)}</title>`,
  ].join('\n')
}

function rewriteHtml(html) {
  const js = html.match(/src="\.\/assets\/([^"]+\.js)"/)?.[1]
  const css = html.match(/href="\.\/assets\/([^"]+\.css)"/)?.[1]
  if (!js) throw new Error('Could not find the built JavaScript asset in index.html')

  const loader = `<script>
      (function () {
        var path = location.pathname;
        var prefix = '/elliott-wave-lab';
        var base = path === prefix || path.indexOf(prefix + '/') === 0 ? prefix + '/' : '/';
        document.write('<base href="' + base + '">');
        document.write('<link rel="icon" type="image/svg+xml" href="' + base + 'favicon.svg" />');
        ${css ? `document.write('<link rel="stylesheet" crossorigin href="' + base + 'assets/${css}" />');` : ''}
        document.write('<script type="module" crossorigin src="' + base + 'assets/${js}"><\\/script>');
        var lang = new URLSearchParams(location.search).get('lang');
        if (lang === 'en' || lang === 'es' || lang === 'fr' || lang === 'pt') {
          document.documentElement.lang = lang;
        }
      })();
    </script>`

  return html
    .replace(/<script>\s*\(function \(\) \{[\s\S]*?<\/script>\s*/, '')
    .replace(/<link rel="icon"[^>]*>\s*/, '')
    .replace(/<script type="module"[^>]*><\/script>\s*/, '')
    .replace(/<link rel="stylesheet"[^>]*>\s*/, '')
    .replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${loader}`)
}

function applyRouteSeo(html, route) {
  const seo = seoFor(route, 'en')
  const noscript = `    <noscript>
      <h1>${escapeHtml(seo.title)}</h1>
      <p>${escapeHtml(seo.description)}</p>
    </noscript>`
  return html
    .replace(/<html lang="[^"]*">/, `<html lang="en">`)
    .replace(/<meta name="description" content="[^"]*" \/>\s*/, '')
    .replace(/<meta name="keywords" content="[^"]*" \/>\s*/, '')
    .replace(/<meta name="robots" content="[^"]*" \/>\s*/, '')
    .replace(/<meta name="author" content="[^"]*" \/>\s*/, '')
    .replace(/<link rel="canonical" href="[^"]*" \/>\s*/, '')
    .replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\s*/g, '')
    .replace(/<meta property="og:[^"]+" content="[^"]*" \/>\s*/g, '')
    .replace(/<meta name="twitter:[^"]+" content="[^"]*" \/>\s*/g, '')
    .replace(/<script type="application\/ld\+json" id="seo-jsonld">[\s\S]*?<\/script>\s*/, '')
    .replace(/<noscript>[\s\S]*?<\/noscript>\s*/, '')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      `<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n${seoTags(route, 'en')}`,
    )
    .replace('<div id="root"></div>', `<div id="root"></div>\n${noscript}`)
    .replace('<html lang="en">', `<html lang="${seo.lang}">`)
}

function writeShell(filePath, html) {
  mkdirSync(join(filePath, '..'), { recursive: true })
  writeFileSync(filePath, html)
}

function sitemapUrl(path, lastmod) {
  const locs = [absoluteUrl(path), ...LANGS.map((lang) => absoluteUrl(path, lang))]
  const alternates = [
    ...LANGS.map(
      (lang) => `      <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(absoluteUrl(path, lang))}" />`,
    ),
    `      <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(absoluteUrl(path))}" />`,
  ].join('\n')

  return locs
    .map(
      (loc) => `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
${alternates}
  </url>`,
    )
    .join('\n')
}

function writeSitemap(posts, siteLastmod) {
  const urls = [
    sitemapUrl('/', siteLastmod),
    sitemapUrl('/campaign', siteLastmod),
    sitemapUrl('/drill', siteLastmod),
    sitemapUrl('/blog', siteLastmod),
    sitemapUrl('/contact', siteLastmod),
    ...posts.map((post) => sitemapUrl(`/blog/${post.slug}`, post.date)),
  ]
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
  writeFileSync(join(dist, 'sitemap.xml'), xml)
}

function writeRobots() {
  writeFileSync(
    join(dist, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`,
  )
}

function postKeywords(post, lang) {
  const localized = post.locales[lang] ?? post.locales.en
  const tags = String(localized?.tags || '')
    .replaceAll('[', '')
    .replaceAll(']', '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
  return [...tags, copy[lang].blogKeywords].filter(Boolean).join(', ')
}

const posts = loadPosts()
const siteLastmod = posts[0]?.date || new Date().toISOString().slice(0, 10)
const baseHtml = rewriteHtml(readFileSync(join(dist, 'index.html'), 'utf8'))

const homeHtml = applyRouteSeo(baseHtml, { kind: 'home' })
writeFileSync(join(dist, 'index.html'), homeHtml)
writeFileSync(join(dist, '404.html'), homeHtml)

mkdirSync(join(dist, 'blog'), { recursive: true })
writeFileSync(join(dist, 'blog', 'index.html'), applyRouteSeo(baseHtml, { kind: 'blog' }))

mkdirSync(join(dist, 'campaign'), { recursive: true })
writeFileSync(join(dist, 'campaign', 'index.html'), applyRouteSeo(baseHtml, { kind: 'campaign' }))

mkdirSync(join(dist, 'drill'), { recursive: true })
writeFileSync(join(dist, 'drill', 'index.html'), applyRouteSeo(baseHtml, { kind: 'drill' }))

for (const post of posts) {
  const english = post.locales.en ?? Object.values(post.locales)[0]
  writeShell(
    join(dist, 'blog', post.slug, 'index.html'),
    applyRouteSeo(baseHtml, {
      kind: 'post',
      slug: post.slug,
      title: english.title,
      seoTitle: english.seoTitle,
      description: english.description,
      date: english.date || post.date,
      keywords: postKeywords(post, 'en'),
    }),
  )
}

mkdirSync(join(dist, 'contact'), { recursive: true })
writeFileSync(join(dist, 'contact', 'index.html'), applyRouteSeo(baseHtml, { kind: 'contact' }))

writeSitemap(posts, siteLastmod)
writeRobots()

console.log(`Wrote SPA shells, sitemap.xml, and robots.txt for /blog, ${posts.length} posts, /campaign, /drill, and /contact`)
