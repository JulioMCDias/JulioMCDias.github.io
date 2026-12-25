import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Icon } from '../../../src/components/base/Icon'

describe('Icon', () => {
  it('renderiza o svg do ícone pedido', () => {
    const { container } = render(<Icon name="globe" aria-hidden="true" />)

    expect(container.querySelector('svg')).toBeInTheDocument()
  })
})
