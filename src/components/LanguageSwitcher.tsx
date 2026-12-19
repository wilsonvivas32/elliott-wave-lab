import { useI18n } from '../i18n/I18nContext'
import type { Lang } from '../types'
import { LanguageFlag } from './LanguageFlag'

const LANGS: { id: Lang; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'es', name: 'Español' },
  { id: 'fr', name: 'Français' },
  { id: 'pt', name: 'Português' },
]

export function LanguageSwitcher() {
  const { lang, setLang, tx } = useI18n()

  return (
    <div className="lang" role="group" aria-label={tx('langLabel')} data-testid="lang-switcher">
      {LANGS.map((item) => {
        const active = lang === item.id
        return (
          <button
            key={item.id}
            type="button"
            className={active ? 'lang-btn active' : 'lang-btn'}
            onClick={() => setLang(item.id)}
            aria-label={item.name}
            title={item.name}
            aria-pressed={active}
            data-testid={`lang-${item.id}`}
          >
            <LanguageFlag lang={item.id} />
          </button>
        )
      })}
    </div>
  )
}
