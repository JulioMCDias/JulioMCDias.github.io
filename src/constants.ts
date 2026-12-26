// URL pública do site, definida no roadmap (Opção A).
export const SITE_URL = 'https://juliomcdias.github.io/' as const

export const LOCALES = ['pt-BR', 'en'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'pt-BR'

// Segmento usado nas rotas e na URL de cada idioma.
export const LOCALE_URL_SEGMENTS: Record<Locale, string> = {
  'pt-BR': 'pt',
  en: 'en',
}

export const URL_SEGMENTS_TO_LOCALE: Record<string, Locale> = {
  pt: 'pt-BR',
  en: 'en',
}

export const STORAGE_KEYS = {
  locale: 'site-games.locale',
} as const

// Slugs das páginas, iguais nos dois idiomas para preservar a rota na troca de idioma.
export const ROUTE_SLUGS = {
  home: '',
  ticTacToe3D: 'tic-tac-toe-3d',
  lamps: 'lamps',
  privacyPolicy: 'privacy-policy',
  contact: 'contact',
} as const

export type RouteKey = keyof typeof ROUTE_SLUGS

export const PLAY_STORE_URLS = {
  ticTacToe3D: 'https://play.google.com/store/apps/details?id=com.julio.jogodavelha',
  lamps: 'https://play.google.com/store/apps/details?id=com.jlmcdeveloper.lamps',
} as const

export const CONTACT_EMAIL = 'juliomarquesdeveloper@gmail.com' as const

export const THIRD_PARTY_PRIVACY_URLS = {
  googlePlayServices: 'https://policies.google.com/privacy',
  admob: 'https://support.google.com/admob/answer/6128543',
  firebaseAnalytics: 'https://firebase.google.com/support/privacy',
} as const
