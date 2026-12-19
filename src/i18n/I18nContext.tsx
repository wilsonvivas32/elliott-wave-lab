import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Lang } from '../types'
import { loadLang, saveLang } from '../lib/storage'
import { t, type MessageKey } from './index'

type Ctx = {
  lang: Lang
  setLang: (lang: Lang) => void
  tx: (key: MessageKey) => string
}

const I18nContext = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const initial = loadLang()
    document.documentElement.lang = initial
    return initial
  })
  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang: (next) => {
        saveLang(next)
        setLangState(next)
        document.documentElement.lang = next
      },
      tx: (key) => t(lang, key),
    }),
    [lang],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('I18nProvider missing')
  return ctx
}
