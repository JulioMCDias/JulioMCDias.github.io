import styled from 'styled-components'
import { COLORS, FONT_SIZES, LAYOUT, SPACING } from '../../../theme/tokens'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.md};
`

const Title = styled.h1`
  font-size: ${FONT_SIZES.xl};
`

const Paragraph = styled.p`
  color: ${COLORS.textMuted};
  font-size: ${FONT_SIZES.md};
  max-width: ${LAYOUT.textMaxWidth};
`

type PageIntroProps = {
  title: string
  description: string
}

export function PageIntro({ title, description }: PageIntroProps) {
  return (
    <Section>
      <Title>{title}</Title>
      <Paragraph>{description}</Paragraph>
    </Section>
  )
}
