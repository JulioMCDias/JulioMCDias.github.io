import { useId } from 'react'
import styled from 'styled-components'
import { COLORS, FONT_SIZES, SPACING } from '../../../theme/tokens'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.md};
`

const Title = styled.h2`
  font-size: ${FONT_SIZES.lg};
`

const List = styled.ul`
  color: ${COLORS.textMuted};
  display: flex;
  flex-direction: column;
  gap: ${SPACING.sm};
  line-height: 1.5;
  padding-left: ${SPACING.lg};
`

type FeatureListProps = {
  title: string
  items: readonly string[]
}

export function FeatureList({ title, items }: FeatureListProps) {
  const titleId = useId()

  return (
    <Section aria-labelledby={titleId}>
      <Title id={titleId}>{title}</Title>
      <List>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </List>
    </Section>
  )
}
