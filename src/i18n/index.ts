import type { Lang } from '../types'
import { en, type MessageKey, type Messages } from './en'
import { es } from './es'
import { fr } from './fr'
import { pt } from './pt'

export const dictionaries: Record<Lang, Messages> = { en, es, fr, pt }

export function t(lang: Lang, key: MessageKey): string {
  return dictionaries[lang][key] ?? dictionaries.en[key] ?? key
}

export function patternLabel(lang: Lang, id: string): string {
  const key = `pat_${id}` as MessageKey
  return t(lang, key)
}

export function ruleLabel(lang: Lang, id: string): string {
  const key = `rule_${id}` as MessageKey
  return t(lang, key)
}

export type { MessageKey, Messages }
