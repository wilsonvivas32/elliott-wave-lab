import type { Lang } from '../types'
import copy from './copy.json'

export const SITE_ORIGIN = 'https://www.elliot-wave-lab.com'
export const SITE_AUTHOR = 'Wilson Vivas'
export const SITE_NAME = 'Elliott Wave Lab'
export const OG_IMAGE_PATH = '/og-image.png'
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const ROBOTS_CONTENT = 'index, follow, max-image-preview:large, max-snippet:-1'
export const SEO_LANGS: Lang[] = ['en', 'es', 'fr', 'pt']

export const OG_LOCALES: Record<Lang, string> = {
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
  pt: 'pt_BR',
}

export type SeoPageKind = 'home' | 'blog' | 'contact' | 'campaign' | 'drill' | 'post'

export type SeoCopy = (typeof copy)['en']

export function seoCopy(lang: Lang): SeoCopy {
  return copy[lang] ?? copy.en
}

export function ogImageUrl(): string {
  return `${SITE_ORIGIN}${OG_IMAGE_PATH}`
}

export function pageTitle(title: string | undefined, lang: Lang): string {
  return title || seoCopy(lang).homeTitle
}

export function normalizePath(path: string): string {
  if (!path || path === '/') return '/'
  const trimmed = path.endsWith('/') ? path.slice(0, -1) : path
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
}

export function absoluteUrl(path: string, lang?: Lang | null): string {
  const normalized = normalizePath(path)
  const url = new URL(normalized === '/' ? '/' : normalized, `${SITE_ORIGIN}/`)
  if (lang) url.searchParams.set('lang', lang)
  return url.toString()
}

export function canonicalUrl(path: string, urlLang: Lang | null): string {
  return urlLang ? absoluteUrl(path, urlLang) : absoluteUrl(path)
}

export function hreflangLinks(path: string): { hreflang: string; href: string }[] {
  return [
    { hreflang: 'en', href: absoluteUrl(path, 'en') },
    { hreflang: 'es', href: absoluteUrl(path, 'es') },
    { hreflang: 'fr', href: absoluteUrl(path, 'fr') },
    { hreflang: 'pt', href: absoluteUrl(path, 'pt') },
    { hreflang: 'x-default', href: absoluteUrl(path) },
  ]
}

export function pageSeoFields(kind: Exclude<SeoPageKind, 'post'>, lang: Lang) {
  const localized = seoCopy(lang)
  if (kind === 'blog') {
    return {
      title: localized.blogTitle,
      description: localized.blogDescription,
      keywords: localized.blogKeywords,
    }
  }
  if (kind === 'contact') {
    return {
      title: localized.contactTitle,
      description: localized.contactDescription,
      keywords: localized.contactKeywords,
    }
  }
  if (kind === 'campaign') {
    return {
      title: localized.campaignTitle,
      description: localized.campaignDescription,
      keywords: localized.campaignKeywords,
    }
  }
  if (kind === 'drill') {
    return {
      title: localized.drillTitle,
      description: localized.drillDescription,
      keywords: localized.drillKeywords,
    }
  }
  return {
    title: localized.homeTitle,
    description: localized.homeDescription,
    keywords: localized.homeKeywords,
  }
}
