import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { App } from '../src/App'
import { STORAGE_KEYS } from '../src/constants'

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.pushState({}, '', '/')
  })

  it('renderiza a home em português em /pt', () => {
    window.history.pushState({}, '', '/pt')
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Site em construção' }),
    ).toBeInTheDocument()
  })

  it('renderiza as rotas dos jogos, privacidade e contato em português', () => {
    const pages = [
      { path: '/pt/tic-tac-toe-3d', title: 'Tic Tac Toe 3D' },
      { path: '/pt/lamps', title: 'Lamps' },
      { path: '/pt/privacy-policy', title: 'Política de Privacidade' },
      { path: '/pt/contact', title: 'Contato' },
    ]

    for (const page of pages) {
      window.history.pushState({}, '', page.path)
      const { unmount } = render(<App />)

      expect(
        screen.getByRole('heading', { name: page.title }),
      ).toBeInTheDocument()
      unmount()
    }
  })

  it('monta o menu com links localizados e marca a página ativa', () => {
    window.history.pushState({}, '', '/pt/lamps')
    render(<App />)

    const nav = screen.getByRole('navigation', { name: 'Navegação principal' })
    const links = within(nav).getAllByRole('link')

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/pt',
      '/pt/tic-tac-toe-3d',
      '/pt/lamps',
      '/pt/privacy-policy',
      '/pt/contact',
    ])
    expect(within(nav).getByRole('link', { name: 'Lamps' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it('navega pelo menu para a página de um jogo', async () => {
    const user = userEvent.setup()
    window.history.pushState({}, '', '/pt')
    render(<App />)

    const nav = screen.getByRole('navigation', { name: 'Navegação principal' })
    await user.click(within(nav).getByRole('link', { name: 'Lamps' }))

    expect(
      await screen.findByRole('heading', { name: 'Lamps' }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe('/pt/lamps')
    expect(within(nav).getByRole('link', { name: 'Lamps' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it('troca para inglês mantendo a rota e salva a preferência', async () => {
    const user = userEvent.setup()
    window.history.pushState({}, '', '/pt/privacy-policy')
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'English' }))

    expect(
      await screen.findByRole('heading', { name: 'Privacy Policy' }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe('/en/privacy-policy')
    expect(window.localStorage.getItem(STORAGE_KEYS.locale)).toBe('en')
  })

  it('redireciona a raiz para o idioma salvo', () => {
    window.localStorage.setItem(STORAGE_KEYS.locale, 'en')
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Site under construction' }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe('/en')
  })

  it('mostra a página 404 e volta para o início do idioma', async () => {
    const user = userEvent.setup()
    window.history.pushState({}, '', '/pt/rota-inexistente')
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Página não encontrada' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Voltar para o início' }))

    expect(
      await screen.findByRole('heading', { name: 'Site em construção' }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe('/pt')
  })
})
