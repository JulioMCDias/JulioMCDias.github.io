import { createContext } from 'react'
import {
  DEFAULT_LOCALE,
  LOCALES,
  STORAGE_KEYS,
  type Locale,
} from '../constants'
import en from './locales/en/common.json'
import ptBR from './locales/pt-BR/common.json'

export type TranslationDictionary = typeof ptBR
export type TranslationKey = keyof TranslationDictionary

export const DICTIONARIES: Record<Locale, Record<TranslationKey, string>> = {
  'pt-BR': ptBR,
  en,
}

export type I18nContextValue = {
  locale: Locale
  t: (key: TranslationKey) => string
  setLocale: (locale: Locale) => void
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

function detectBrowserLocale(): Locale {
  const languages =
    window.navigator.languages && window.navigator.languages.length > 0
      ? window.navigator.languages
      : [window.navigator.language]

  for (const language of languages) {
    const normalized = language.toLowerCase()

    if (normalized.startsWith('pt')) {
      return 'pt-BR'
    }

    if (normalized.startsWith('en')) {
      return 'en'
    }
  }

  return DEFAULT_LOCALE
}

export function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return DEFAULT_LOCALE
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.locale)
    if (isLocale(stored)) {
      return stored
    }
  } catch {
    // Armazenamento indisponível: segue para a detecção do navegador.
  }

  return detectBrowserLocale()
}
