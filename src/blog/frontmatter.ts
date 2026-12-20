import type { BlogCategory, BlogFrontmatter, PracticeTarget } from './types'

const CATEGORIES: BlogCategory[] = ['rules', 'fibonacci', 'trading']
const PRACTICES: PracticeTarget[] = ['ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'drill']

function parseScalar(raw: string): string {
  const value = raw.trim()
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    return value.slice(1, -1)
  }
  return value
}

function parseList(raw: string): string[] {
  const value = raw.trim()
  if (value.startsWith('[') && value.endsWith(']')) {
    return value
      .slice(1, -1)
      .split(',')
      .map((item) => parseScalar(item))
      .filter(Boolean)
  }
  return value ? [parseScalar(value)] : []
}

export function parseFrontmatter(raw: string): { data: Record<string, string | string[]>; body: string } {
  const text = raw.replace(/^\uFEFF/, '')
  if (!text.startsWith('---')) return { data: {}, body: text.trim() }
  const end = text.indexOf('\n---', 3)
  if (end < 0) return { data: {}, body: text.trim() }
  const block = text.slice(3, end).trim()
  const body = text.slice(end + 4).replace(/^\s*\n/, '')
  const data: Record<string, string | string[]> = {}
  let listKey: string | null = null

  for (const line of block.split('\n')) {
    const listItem = line.match(/^\s+-\s+(.*)$/)
    if (listItem && listKey) {
      const current = data[listKey]
      const next = Array.isArray(current) ? current : []
      next.push(parseScalar(listItem[1]))
      data[listKey] = next
      continue
    }
    const pair = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (!pair) continue
    const [, key, rest] = pair
    if (!rest) {
      listKey = key
      data[key] = []
      continue
    }
    listKey = null
    data[key] = rest.trim().startsWith('[') ? parseList(rest) : parseScalar(rest)
  }

  return { data, body: body.trim() }
}

function asString(value: string | string[] | undefined, fallback = ''): string {
  if (Array.isArray(value)) return value.join(', ')
  return value ?? fallback
}

function asList(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value
  if (!value) return []
  return parseList(value)
}

export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function toFrontmatter(data: Record<string, string | string[]>, slug: string): BlogFrontmatter {
  const category = asString(data.category, 'rules')
  const practice = asString(data.practice, 'drill')
  return {
    title: asString(data.title, slug),
    excerpt: asString(data.excerpt),
    date: asString(data.date, '2026-12-19'),
    category: CATEGORIES.includes(category as BlogCategory) ? (category as BlogCategory) : 'rules',
    tags: asList(data.tags),
    practice: PRACTICES.includes(practice as PracticeTarget) ? (practice as PracticeTarget) : 'drill',
    description: asString(data.description) || undefined,
    seoTitle: asString(data.seoTitle) || undefined,
  }
}
