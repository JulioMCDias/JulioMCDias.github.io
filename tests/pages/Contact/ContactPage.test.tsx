import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { App } from '../../../src/App'

describe('ContactPage', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.pushState({}, '', '/')
  })

  it('apresenta o contato por e-mail em português', () => {
    window.history.pushState({}, '', '/pt/contact')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Contato' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Fale com JLMCDeveloper por e-mail.'),
    ).toBeInTheDocument()
    expect(
      screen.queryByText('Página de contato em construção.'),
    ).not.toBeInTheDocument()

    const section = screen.getByRole('region', { name: 'E-mail' })
    expect(
      within(section).getByText(
        'Para dúvidas, sugestões ou solicitações relacionadas aos jogos e à privacidade, envie uma mensagem para:',
      ),
    ).toBeInTheDocument()

    const emailLink = within(section).getByRole('link', {
      name: 'juliomarquesdeveloper@gmail.com',
    })
    expect(emailLink).toHaveAttribute(
      'href',
      'mailto:juliomarquesdeveloper@gmail.com',
    )
    expect(emailLink).toHaveTextContent('juliomarquesdeveloper@gmail.com')

    expect(
      within(section).getByText(
        'O site não usa formulário de contato; ao clicar no endereço, o aplicativo de e-mail do seu dispositivo será aberto.',
      ),
    ).toBeInTheDocument()
    expect(within(section).queryByRole('form')).not.toBeInTheDocument()
    expect(within(section).queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('apresenta o contato por e-mail em inglês', () => {
    window.history.pushState({}, '', '/en/contact')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Contact' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Get in touch with JLMCDeveloper by email.'),
    ).toBeInTheDocument()

    const section = screen.getByRole('region', { name: 'Email' })
    expect(
      within(section).getByText(
        'For questions, suggestions, or requests related to the games and privacy, send a message to:',
      ),
    ).toBeInTheDocument()

    const emailLink = within(section).getByRole('link', {
      name: 'juliomarquesdeveloper@gmail.com',
    })
    expect(emailLink).toHaveAttribute(
      'href',
      'mailto:juliomarquesdeveloper@gmail.com',
    )
    expect(
      within(section).getByText(
        "This website does not use a contact form; clicking the address opens your device's email app.",
      ),
    ).toBeInTheDocument()
  })
})
