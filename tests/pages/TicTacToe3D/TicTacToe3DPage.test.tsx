import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { App } from '../../../src/App'

describe('TicTacToe3DPage', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.pushState({}, '', '/')
  })

  it('apresenta descrição, características e capturas em português', () => {
    window.history.pushState({}, '', '/pt/tic-tac-toe-3d')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Tic Tac Toe 3D' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Ícone do jogo Tic Tac Toe 3D' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Cinco níveis de dificuldade e sete tabuleiros, do clássico 3x3 ao desafiador 4x4x4.',
      ),
    ).toBeInTheDocument()

    const about = screen.getByRole('region', { name: 'Sobre o jogo' })
    expect(
      within(about).getByText(/campanha com mais de 100 níveis/),
    ).toBeInTheDocument()

    const features = screen.getByRole('region', { name: 'Características' })
    const items = within(features).getAllByRole('listitem')
    expect(items).toHaveLength(8)
    expect(items[0]).toHaveTextContent('Campanha com mais de 100 níveis')
    expect(items[7]).toHaveTextContent(
      'Multiplayer no mesmo dispositivo e por Bluetooth',
    )

    const gallery = screen.getByRole('region', { name: 'Capturas de tela' })
    const images = within(gallery).getAllByRole('img')
    expect(images).toHaveLength(4)
    expect(images[0]).toHaveAttribute(
      'alt',
      'Menu principal do Tic Tac Toe 3D com as opções de um jogador, nível personalizado, multijogador e sair',
    )
    expect(images[3]).toHaveAttribute(
      'alt',
      'Tela de seleção de jogo do Tic Tac Toe 3D com o tabuleiro 3x3x3 em camadas',
    )
    expect(images[0]).toHaveAttribute('loading', 'lazy')

    const playStoreLink = screen.getByRole('link', {
      name: 'Ver Tic Tac Toe 3D na Play Store',
    })
    expect(playStoreLink).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?id=com.julio.jogodavelha',
    )
    expect(playStoreLink).toHaveAttribute('target', '_blank')
    expect(playStoreLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(playStoreLink).toHaveTextContent('Ver na Play Store')
  })

  it('apresenta a página em inglês com textos e capturas próprios', () => {
    window.history.pushState({}, '', '/en/tic-tac-toe-3d')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Tic Tac Toe 3D' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Five difficulty levels and seven boards, from the classic 3x3 to the challenging 4x4x4.',
      ),
    ).toBeInTheDocument()

    const features = screen.getByRole('region', { name: 'Features' })
    expect(within(features).getAllByRole('listitem')).toHaveLength(8)
    expect(within(features).getByText('Game statistics')).toBeInTheDocument()

    const gallery = screen.getByRole('region', { name: 'Screenshots' })
    const images = within(gallery).getAllByRole('img')
    expect(images).toHaveLength(4)
    expect(images[0]).toHaveAttribute(
      'alt',
      'Tic Tac Toe 3D main menu with Simple Player, Customize Level, Multiplayer, and Exit options',
    )

    const playStoreLink = screen.getByRole('link', {
      name: 'View Tic Tac Toe 3D on Play Store',
    })
    expect(playStoreLink).toHaveTextContent('View on Play Store')
  })
})
