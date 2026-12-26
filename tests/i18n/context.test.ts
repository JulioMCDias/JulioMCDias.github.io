import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { STORAGE_KEYS } from '../../src/constants'
import { resolveInitialLocale } from '../../src/i18n/context'

const originalLanguage = Object.getOwnPropertyDescriptor(
  window.navigator,
  'language',
)
const originalLanguages = Object.getOwnPropertyDescriptor(
  window.navigator,
  'languages',
)

function setNavigatorLanguages(languages: string[]) {
  Object.defineProperty(window.navigator, 'language', {
    configurable: true,
    value: languages[0],
  })
  Object.defineProperty(window.navigator, 'languages', {
    configurable: true,
    value: languages,
  })
}

describe('idioma inicial da raiz', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    if (originalLanguage) {
      Object.defineProperty(window.navigator, 'language', originalLanguage)
    }
    if (originalLanguages) {
      Object.defineProperty(window.navigator, 'languages', originalLanguages)
    }
  })

  it('detecta inglês no navegador', () => {
    setNavigatorLanguages(['en-US'])

    expect(resolveInitialLocale()).toBe('en')
  })

  it('detecta português no navegador', () => {
    setNavigatorLanguages(['pt-BR'])

    expect(resolveInitialLocale()).toBe('pt-BR')
  })

  it('usa o primeiro idioma suportado da lista do navegador', () => {
    setNavigatorLanguages(['es-ES', 'en-GB', 'pt-BR'])

    expect(resolveInitialLocale()).toBe('en')
  })

  it('usa português como padrão quando o navegador não tem idioma suportado', () => {
    setNavigatorLanguages(['es-ES'])

    expect(resolveInitialLocale()).toBe('pt-BR')
  })

  it('prioriza a preferência salva no navegador', () => {
    setNavigatorLanguages(['en-US'])
    window.localStorage.setItem(STORAGE_KEYS.locale, 'pt-BR')

    expect(resolveInitialLocale()).toBe('pt-BR')
  })
})
