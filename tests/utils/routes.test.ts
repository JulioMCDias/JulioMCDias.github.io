import { describe, expect, it } from 'vitest'
import { buildLocalizedPath, switchLocaleInPath } from '../../src/utils/routes'

describe('rotas localizadas', () => {
  it('monta o caminho com prefixo de idioma e slug da página', () => {
    expect(buildLocalizedPath('pt-BR', 'home')).toBe('/pt')
    expect(buildLocalizedPath('en', 'home')).toBe('/en')
    expect(buildLocalizedPath('pt-BR', 'ticTacToe3D')).toBe('/pt/tic-tac-toe-3d')
    expect(buildLocalizedPath('en', 'privacyPolicy')).toBe('/en/privacy-policy')
    expect(buildLocalizedPath('pt-BR', 'contact')).toBe('/pt/contact')
  })

  it('troca o idioma preservando o restante da rota', () => {
    expect(switchLocaleInPath('/pt/tic-tac-toe-3d', 'en')).toBe('/en/tic-tac-toe-3d')
    expect(switchLocaleInPath('/en/lamps', 'pt-BR')).toBe('/pt/lamps')
    expect(switchLocaleInPath('/pt', 'en')).toBe('/en')
    expect(switchLocaleInPath('/pt/rota-inexistente', 'en')).toBe('/en/rota-inexistente')
  })
})
