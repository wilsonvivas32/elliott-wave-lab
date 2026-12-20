import type { Lang } from '../types'

export type BlogCategory = 'rules' | 'fibonacci' | 'trading'

export type PracticeTarget = 'ch2' | 'ch3' | 'ch4' | 'ch5' | 'ch6' | 'ch7' | 'drill'

export type BlogFrontmatter = {
  title: string
  excerpt: string
  date: string
  category: BlogCategory
  tags: string[]
  practice: PracticeTarget
  description?: string
  seoTitle?: string
}

export type LocalizedPost = BlogFrontmatter & {
  slug: string
  lang: Lang
  fallback: boolean
  body: string
  readingMinutes: number
}

export type BlogPostSummary = {
  slug: string
  date: string
  category: BlogCategory
  tags: string[]
  practice: PracticeTarget
  locales: Partial<Record<Lang, BlogFrontmatter & { body: string; readingMinutes: number }>>
}
