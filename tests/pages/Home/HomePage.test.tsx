import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { App } from '../../../src/App'

describe('HomePage', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.pushState({}, '', '/')
  })

  it('apresenta o desenvolvedor e os dois jogos em português', () => {
    window.history.pushState({}, '', '/pt')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Jogos para Android' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Conheça os jogos de JLMCDeveloper: Tic Tac Toe 3D e Lamps, disponíveis na Google Play.',
      ),
    ).toBeInTheDocument()

    const showcase = screen.getByRole('region', { name: 'Jogos' })
    const cardTitles = within(showcase).getAllByRole('heading', { level: 3 })

    expect(cardTitles.map((title) => title.textContent)).toEqual([
      'Tic Tac Toe 3D',
      'Lamps',
    ])

    const ticTacToeCard = cardTitles[0].closest('article')!
    const lampsCard = cardTitles[1].closest('article')!

    expect(
      within(ticTacToeCard).getByRole('img', {
        name: 'Ícone do jogo Tic Tac Toe 3D',
      }),
    ).toBeInTheDocument()
    expect(
      within(ticTacToeCard).getByText(
        'Sete tabuleiros, cinco níveis de dificuldade e multiplayer no mesmo dispositivo ou por Bluetooth.',
      ),
    ).toBeInTheDocument()

    const ticTacToeLink = within(ticTacToeCard).getByRole('link', {
      name: 'Ver Tic Tac Toe 3D na Play Store',
    })

    expect(ticTacToeLink).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?id=com.julio.jogodavelha',
    )
    expect(ticTacToeLink).toHaveAttribute('target', '_blank')
    expect(ticTacToeLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(ticTacToeLink).toHaveTextContent('Ver na Play Store')

    expect(
      within(lampsCard).getByRole('img', { name: 'Ícone do jogo Lamps' }),
    ).toBeInTheDocument()
    expect(
      within(lampsCard).getByText(
        'Jogo de lógica com mais de 70 níveis para iluminar todos os circuitos sem queimar as lâmpadas.',
      ),
    ).toBeInTheDocument()

    const lampsLink = within(lampsCard).getByRole('link', {
      name: 'Ver Lamps na Play Store',
    })

    expect(lampsLink).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?id=com.jlmcdeveloper.lamps',
    )
    expect(lampsLink).toHaveAttribute('target', '_blank')
    expect(lampsLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(lampsLink).toHaveTextContent('Ver na Play Store')
  })

  it('apresenta os jogos em inglês', () => {
    window.history.pushState({}, '', '/en')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Android games' }),
    ).toBeInTheDocument()

    const showcase = screen.getByRole('region', { name: 'Games' })
    const ticTacToeCard = within(showcase)
      .getByRole('heading', { level: 3, name: 'Tic Tac Toe 3D' })
      .closest('article')!
    const lampsCard = within(showcase)
      .getByRole('heading', { level: 3, name: 'Lamps' })
      .closest('article')!

    expect(
      within(ticTacToeCard).getByText(
        'Seven boards, five difficulty levels, and multiplayer on the same device or over Bluetooth.',
      ),
    ).toBeInTheDocument()
    expect(
      within(ticTacToeCard).getByRole('link', {
        name: 'View Tic Tac Toe 3D on Play Store',
      }),
    ).toHaveTextContent('View on Play Store')
    expect(
      within(lampsCard).getByText(
        'A logic game with more than 70 levels to light every circuit without burning out the lamps.',
      ),
    ).toBeInTheDocument()
    expect(
      within(lampsCard).getByRole('link', {
        name: 'View Lamps on Play Store',
      }),
    ).toHaveTextContent('View on Play Store')
  })

  it('mantém no rodapé os links institucionais e de privacidade', () => {
    window.history.pushState({}, '', '/pt')
    render(<App />)

    const footer = screen.getByRole('contentinfo')

    expect(within(footer).getByRole('link', { name: 'Privacidade' })).toHaveAttribute(
      'href',
      '/pt/privacy-policy',
    )
    expect(within(footer).getByRole('link', { name: 'Contato' })).toHaveAttribute(
      'href',
      '/pt/contact',
    )
    expect(within(footer).getByText('JLMCDeveloper')).toBeInTheDocument()
  })
})
