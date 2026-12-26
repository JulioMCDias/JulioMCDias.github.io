import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Card } from '../../../src/components/base/Card'

describe('Card', () => {
  it('renderiza o conteúdo filho', () => {
    const content = 'Conteúdo do card'
    render(
      <Card>
        <p>{content}</p>
      </Card>,
    )

    expect(screen.getByText(content)).toBeInTheDocument()
  })
})
