import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ButtonLink } from '../../../src/components/base/ButtonLink'

describe('ButtonLink', () => {
  it('renderiza um link com o destino informado', () => {
    const label = 'Abrir'
    const href = 'https://example.com/'

    render(<ButtonLink href={href}>{label}</ButtonLink>)

    const link = screen.getByRole('link', { name: label })

    expect(link).toHaveAttribute('href', href)
  })
})
