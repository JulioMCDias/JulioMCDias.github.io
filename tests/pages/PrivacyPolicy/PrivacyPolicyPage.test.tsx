import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { App } from '../../../src/App'

const THIRD_PARTY_LINKS = [
  {
    name: 'Google Play Services',
    href: 'https://policies.google.com/privacy',
  },
  {
    name: 'AdMob',
    href: 'https://support.google.com/admob/answer/6128543',
  },
  {
    name: 'Firebase Analytics',
    href: 'https://firebase.google.com/support/privacy',
  },
]

describe('PrivacyPolicyPage', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.pushState({}, '', '/')
  })

  it('apresenta a política completa em português cobrindo os dois jogos', () => {
    window.history.pushState({}, '', '/pt/privacy-policy')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Política de Privacidade' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Última atualização: 26 de dezembro de 2026'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/^Esta Política de Privacidade descreve como JLMCDeveloper/),
    ).toBeInTheDocument()
    expect(
      screen.queryByText('Política de privacidade em construção.'),
    ).not.toBeInTheDocument()

    const services = screen.getByRole('region', {
      name: 'Serviços de terceiros',
    })
    for (const link of THIRD_PARTY_LINKS) {
      const anchor = within(services).getByRole('link', { name: link.name })
      expect(anchor).toHaveAttribute('href', link.href)
      expect(anchor).toHaveAttribute('target', '_blank')
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
    }

    const consent = screen.getByRole('region', {
      name: 'Consentimento e anúncios',
    })
    expect(within(consent).getByText(/consentimento/)).toBeInTheDocument()

    const cookies = screen.getByRole('region', {
      name: 'Cookies e dados do site',
    })
    expect(
      within(cookies).getByText(/preferência de idioma \(pt-BR ou en\)/),
    ).toBeInTheDocument()

    const lgpd = screen.getByRole('region', { name: 'Direitos da LGPD' })
    expect(within(lgpd).getByText(/Lei nº 13\.709\/2018/)).toBeInTheDocument()
    expect(within(lgpd).getAllByRole('listitem')).toHaveLength(5)

    const contact = screen.getByRole('region', { name: 'Contato' })
    const emailLink = within(contact).getByRole('link', {
      name: 'juliomarquesdeveloper@gmail.com',
    })
    expect(emailLink).toHaveAttribute(
      'href',
      'mailto:juliomarquesdeveloper@gmail.com',
    )
  })

  it('apresenta a política completa em inglês', () => {
    window.history.pushState({}, '', '/en/privacy-policy')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Privacy Policy' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Last updated: December 26, 2026'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/^This Privacy Policy describes how JLMCDeveloper/),
    ).toBeInTheDocument()

    const services = screen.getByRole('region', {
      name: 'Third-party services',
    })
    for (const link of THIRD_PARTY_LINKS) {
      const anchor = within(services).getByRole('link', { name: link.name })
      expect(anchor).toHaveAttribute('href', link.href)
      expect(anchor).toHaveAttribute('target', '_blank')
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
    }

    const consent = screen.getByRole('region', { name: 'Consent and ads' })
    expect(within(consent).getByText(/consent/)).toBeInTheDocument()

    const lgpd = screen.getByRole('region', {
      name: 'Your rights under the LGPD',
    })
    expect(
      within(lgpd).getByText(/Lei nº 13\.709\/2018/),
    ).toBeInTheDocument()
    expect(within(lgpd).getAllByRole('listitem')).toHaveLength(5)

    const contact = screen.getByRole('region', { name: 'Contact' })
    expect(
      within(contact).getByRole('link', {
        name: 'juliomarquesdeveloper@gmail.com',
      }),
    ).toHaveAttribute('href', 'mailto:juliomarquesdeveloper@gmail.com')
  })
})
