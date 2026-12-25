import { render, screen } from '@testing-library/react'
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

  it('troca para inglês mantendo a rota e salva a preferência', async () => {
    const user = userEvent.setup()
    window.history.pushState({}, '', '/pt')
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'English' }))

    expect(
      await screen.findByRole('heading', { name: 'Site under construction' }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe('/en')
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
