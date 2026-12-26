import type { ReactNode } from 'react'
import styled from 'styled-components'
import { COLORS, RADII, SPACING } from '../../../theme/tokens'

const CardContainer = styled.article`
  background: ${COLORS.surface};
  border: 1px solid ${COLORS.border};
  border-radius: ${RADII.md};
  display: flex;
  flex-direction: column;
  gap: ${SPACING.sm};
  padding: ${SPACING.md};
`

type CardProps = {
  children: ReactNode
}

export function Card({ children }: CardProps) {
  return <CardContainer>{children}</CardContainer>
}
