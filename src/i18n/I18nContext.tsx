import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang } from '../types'
import { readUrlLang, writeUrlLang } from '../lib/langUrl'
import { loadLang, saveLang } from '../lib/storage'
import { t, type MessageKey } from './index'

type Ctx = {
  lang: Lang
  setLang: (lang: Lang) => void
  tx: (key: MessageKey) => string
}

const I18nContext = createContext<Ctx | null>(null)

function resolveInitialLang(): Lang {
  const fromUrl = readUrlLang()
  const initial = fromUrl ?? loadLang()
  document.documentElement.lang = initial
  if (fromUrl) saveLang(fromUrl)
  else if (initial !== 'en') writeUrlLang(initial)
  return initial
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => resolveInitialLang())

  useEffect(() => {
    const sync = () => {
      const next = readUrlLang() ?? loadLang()
      saveLang(next)
      setLangState(next)
      document.documentElement.lang = next
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang: (next) => {
        saveLang(next)
        writeUrlLang(next)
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
