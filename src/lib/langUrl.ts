import type { Lang } from '../types'

export const LANGS: Lang[] = ['en', 'es', 'fr', 'pt']

export function isLang(value: string | null | undefined): value is Lang {
  return value === 'en' || value === 'es' || value === 'fr' || value === 'pt'
}

export function readUrlLang(search = typeof window === 'undefined' ? '' : window.location.search): Lang | null {
  const value = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search).get('lang')
  return isLang(value) ? value : null
}

export function writeUrlLang(lang: Lang) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (url.searchParams.get('lang') === lang) return
  url.searchParams.set('lang', lang)
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
}

export function withLangQuery(path: string, lang: Lang | null = readUrlLang()): string {
  const hashIndex = path.indexOf('#')
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : ''
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path
  const queryIndex = withoutHash.indexOf('?')
  const pathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash
  const params = new URLSearchParams(queryIndex >= 0 ? withoutHash.slice(queryIndex + 1) : '')
  if (lang && !params.has('lang')) params.set('lang', lang)
  const query = params.toString()
  return `${pathname}${query ? `?${query}` : ''}${hash}`
}
