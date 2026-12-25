import { useCallback, useEffect, useMemo, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  DEFAULT_LOCALE,
  LOCALE_URL_SEGMENTS,
  STORAGE_KEYS,
  type Locale,
} from '../constants'
import {
  DICTIONARIES,
  I18nContext,
  type I18nContextValue,
  type TranslationKey,
} from './context'

type I18nProviderProps = {
  locale: Locale
  children: ReactNode
}

export function I18nProvider({ locale, children }: I18nProviderProps) {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.locale, locale)
    } catch {
      // Armazenamento indisponível: a preferência vale só para a sessão.
    }
  }, [locale])

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) {
        return
      }

      const segments = location.pathname.split('/')
      segments[1] = LOCALE_URL_SEGMENTS[nextLocale]

      navigate(`${segments.join('/')}${location.search}${location.hash}`)
    },
    [locale, location.hash, location.pathname, location.search, navigate],
  )

  const t = useCallback(
    (key: TranslationKey) => DICTIONARIES[locale][key] ?? DICTIONARIES[DEFAULT_LOCALE][key],
    [locale],
  )

  const value = useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
