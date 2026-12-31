import { describe, expect, it } from 'vitest'
import {
  getPrerenderPaths,
  render,
} from '../../src/entry-server'

describe('prerender das rotas públicas', () => {
  it('lista as dez rotas nos dois idiomas', () => {
    expect(getPrerenderPaths()).toEqual([
      '/pt',
      '/pt/tic-tac-toe-3d',
      '/pt/lamps',
      '/pt/privacy-policy',
      '/pt/contact',
      '/en',
      '/en/tic-tac-toe-3d',
      '/en/lamps',
      '/en/privacy-policy',
      '/en/contact',
    ])
  })

  it('gera a política de privacidade em inglês com conteúdo estático', () => {
    const { html, styles } = render('/en/privacy-policy')

    expect(html).toContain('Privacy Policy')
    expect(html).toContain('Your rights under the LGPD')
    expect(html).toContain('mailto:juliomarquesdeveloper@gmail.com')
    expect(styles).toContain('<style')
  })

  it('gera a política de privacidade em português com conteúdo estático', () => {
    const { html } = render('/pt/privacy-policy')

    expect(html).toContain('Política de Privacidade')
    expect(html).toContain('Direitos da LGPD')
    expect(html).toContain('Última atualização: 26 de dezembro de 2026')
  })
})
