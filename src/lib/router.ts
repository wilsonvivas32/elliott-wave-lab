import { withLangQuery } from './langUrl'

const GH_PAGES_PREFIX = '/elliott-wave-lab'

export type AppRoute =
  | { kind: 'app' }
  | { kind: 'campaign' }
  | { kind: 'drill' }
  | { kind: 'blog' }
  | { kind: 'post'; slug: string }
  | { kind: 'contact' }

export type BlogRoute = Exclude<AppRoute, { kind: 'contact' }>

export function siteBase(): string {
  if (typeof window === 'undefined') return ''
  const path = window.location.pathname
  if (path === GH_PAGES_PREFIX || path.startsWith(`${GH_PAGES_PREFIX}/`)) return GH_PAGES_PREFIX
  return ''
}

export function currentPath(): string {
  const base = siteBase()
  let path = window.location.pathname.slice(base.length)
  if (!path.startsWith('/')) path = `/${path}`
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1)
  return path || '/'
}

export function currentSearch(): URLSearchParams {
  return new URLSearchParams(window.location.search)
}

export function hrefFor(path: string): string {
  const base = siteBase()
  const localized = withLangQuery(path)
  const queryIndex = localized.indexOf('?')
  const pathname = queryIndex >= 0 ? localized.slice(0, queryIndex) : localized
  const search = queryIndex >= 0 ? localized.slice(queryIndex) : ''
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`
  return `${base}${normalized}${search}` || '/'
}

export function navigateTo(path: string, replace = false) {
  const url = hrefFor(path)
  if (replace) window.history.replaceState({}, '', url)
  else window.history.pushState({}, '', url)
}

export function parseAppRoute(path = currentPath()): AppRoute {
  if (path === '/contact') return { kind: 'contact' }
  if (path === '/blog') return { kind: 'blog' }
  if (path === '/campaign') return { kind: 'campaign' }
  if (path === '/drill') return { kind: 'drill' }
  const match = path.match(/^\/blog\/([^/]+)$/)
  if (match) return { kind: 'post', slug: decodeURIComponent(match[1]) }
  return { kind: 'app' }
}

export function parseBlogRoute(path = currentPath()): BlogRoute {
  const route = parseAppRoute(path)
  if (route.kind === 'contact') return { kind: 'app' }
  return route
}
