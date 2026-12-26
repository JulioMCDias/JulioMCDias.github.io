import { useId } from 'react'
import styled from 'styled-components'
import { COLORS, FONT_SIZES, LAYOUT, SPACING } from '../../../theme/tokens'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.md};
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

type ContentSectionProps = {
  title: string
  paragraphs: readonly string[]
}

export function ContentSection({ title, paragraphs }: ContentSectionProps) {
  const titleId = useId()

  return (
    <Section aria-labelledby={titleId}>
      <Title id={titleId}>{title}</Title>
      <Body>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Body>
    </Section>
  )
}
