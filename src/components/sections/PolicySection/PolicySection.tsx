import type { ReactNode } from 'react'
import { useId } from 'react'
import styled from 'styled-components'
import { COLORS, FONT_SIZES, LAYOUT, SPACING } from '../../../theme/tokens'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.sm};
`

const Title = styled.h2`
  font-size: ${FONT_SIZES.lg};
`

const Body = styled.div`
  color: ${COLORS.textMuted};
  display: flex;
  flex-direction: column;
  gap: ${SPACING.sm};
  line-height: 1.5;
  max-width: ${LAYOUT.textMaxWidth};
`

type PolicySectionProps = {
  title: string
  children: ReactNode
}

export function PolicySection({ title, children }: PolicySectionProps) {
  const titleId = useId()

  return (
    <Section aria-labelledby={titleId}>
      <Title id={titleId}>{title}</Title>
      <Body>{children}</Body>
    </Section>
  )
}
