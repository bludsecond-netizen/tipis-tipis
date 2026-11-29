import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { loc, ui, type Lang, type Localized, type UiKey } from './brand'

type I18nValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: UiKey) => string
  tx: (value: Localized) => string
}

const I18nContext = createContext<I18nValue | null>(null)

const STORAGE_KEY = 'eremoir:lang'

function initialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'en' || saved === 'id') return saved
  return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const t = useCallback((key: UiKey) => ui[key][lang], [lang])
  const tx = useCallback((value: Localized) => loc(value, lang), [lang])

  const value = useMemo(() => ({ lang, setLang, t, tx }), [lang, t, tx])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
