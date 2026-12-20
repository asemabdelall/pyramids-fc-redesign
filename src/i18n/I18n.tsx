import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Bi } from '../data/club'
import { dict, type Key } from './dict'

type Lang = 'en' | 'ar'
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string; b: (v: Bi) => string }

const I18nCtx = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || 'en')
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('lang', lang)
  }, [lang])
  const value: Ctx = { lang, setLang, t: (k) => dict[k][lang], b: (v) => v[lang] }
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>
}

export function useI18n() {
  const c = useContext(I18nCtx)
  if (!c) throw new Error('useI18n outside provider')
  return c
}
