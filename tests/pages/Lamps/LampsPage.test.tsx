import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { App } from '../../../src/App'

describe('LampsPage', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.pushState({}, '', '/')
  })

  it('apresenta descrição, regras, campanha e capturas em português', () => {
    window.history.pushState({}, '', '/pt/lamps')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Lamps' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Ícone do jogo Lamps' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Jogo de lógica de simulação de circuitos elétricos: acenda todas as lâmpadas sem deixar nenhuma queimar.',
      ),
    ).toBeInTheDocument()

    const about = screen.getByRole('region', { name: 'Sobre o jogo' })
    expect(
      within(about).getByText(/não exige conhecimentos específicos para jogar/),
    ).toBeInTheDocument()

    const rules = screen.getByRole('region', { name: 'Regras' })
    expect(
      within(rules).getByText(
        'O objetivo é acender todas as lâmpadas do circuito usando as chaves, sem deixar que nenhuma lâmpada queime.',
      ),
    ).toBeInTheDocument()

    const campaign = screen.getByRole('region', { name: 'Campanha' })
    expect(
      within(campaign).getByText(
        'O jogo tem uma campanha com mais de 70 níveis para você se desafiar.',
      ),
    ).toBeInTheDocument()

    const gallery = screen.getByRole('region', { name: 'Capturas de tela' })
    const images = within(gallery).getAllByRole('img')
    expect(images).toHaveLength(4)
    expect(images[0]).toHaveAttribute(
      'alt',
      'Tela do Lamps com um circuito simples de uma chave e uma lâmpada',
    )
    expect(images[3]).toHaveAttribute(
      'alt',
      'Tela de seleção de níveis do Lamps com o nível 1 liberado e os demais bloqueados',
    )
    expect(images[0]).toHaveAttribute('loading', 'lazy')

    const playStoreLink = screen.getByRole('link', {
      name: 'Ver Lamps na Play Store',
    })
    expect(playStoreLink).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?id=com.jlmcdeveloper.lamps',
    )
    expect(playStoreLink).toHaveAttribute('target', '_blank')
    expect(playStoreLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(playStoreLink).toHaveTextContent('Ver na Play Store')
  })

  it('apresenta a página em inglês com textos e capturas próprios', () => {
    window.history.pushState({}, '', '/en/lamps')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Lamps' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'A logic game that simulates electrical circuits: light every lamp without burning any of them out.',
      ),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('region', { name: 'About the game' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Rules' })).toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: 'Campaign' }),
    ).toBeInTheDocument()

    const gallery = screen.getByRole('region', { name: 'Screenshots' })
    const images = within(gallery).getAllByRole('img')
    expect(images).toHaveLength(4)
    expect(images[0]).toHaveAttribute(
      'alt',
      'Lamps screen with a simple circuit containing two switches and two lamps',
    )

    const playStoreLink = screen.getByRole('link', {
      name: 'View Lamps on Play Store',
    })
    expect(playStoreLink).toHaveTextContent('View on Play Store')
  })
})
