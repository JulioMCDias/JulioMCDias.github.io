import { useId } from 'react'
import styled from 'styled-components'
import {
  COLORS,
  FONT_SIZES,
  LAYOUT,
  SPACING,
} from '../../../theme/tokens'
import { ButtonLink } from '../../base/ButtonLink'
import { Card } from '../../base/Card'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.md};
  max-width: ${LAYOUT.textMaxWidth};
`

const Title = styled.h2`
  font-size: ${FONT_SIZES.lg};
`

const Intro = styled.p`
  color: ${COLORS.textMuted};
  line-height: 1.5;
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${SPACING.sm};
`

const Note = styled.p`
  color: ${COLORS.textMuted};
  font-size: ${FONT_SIZES.sm};
  line-height: 1.5;
`

type ContactCardProps = {
  title: string
  intro: string
  email: string
  note: string
}

export function ContactCard({
  title,
  intro,
  email,
  note,
}: ContactCardProps) {
  const titleId = useId()

  return (
    <Section aria-labelledby={titleId}>
      <Title id={titleId}>{title}</Title>
      <Card>
        <Intro>{intro}</Intro>
        <Actions>
          <ButtonLink $active href={`mailto:${email}`}>
            {email}
          </ButtonLink>
        </Actions>
        <Note>{note}</Note>
      </Card>
    </Section>
  )
}
