import styled from 'styled-components'
import { COLORS, FONT_SIZES, RADII, SPACING } from '../../../theme/tokens'
import { ButtonLink } from '../../base/ButtonLink'
import { Card } from '../../base/Card'

const Header = styled.div`
  align-items: center;
  display: flex;
  gap: ${SPACING.md};
`

const Icon = styled.img`
  border: 1px solid ${COLORS.border};
  border-radius: ${RADII.md};
  flex-shrink: 0;
  height: 4.5rem;
  object-fit: cover;
  width: 4.5rem;
`

const Title = styled.h3`
  font-size: ${FONT_SIZES.lg};
`

const Summary = styled.p`
  color: ${COLORS.textMuted};
  font-size: ${FONT_SIZES.md};
  line-height: 1.5;
`

const Actions = styled.div`
  display: flex;
  margin-top: auto;
`

type GameCardProps = {
  name: string
  summary: string
  iconSrc: string
  iconAlt: string
  playStoreUrl: string
  playStoreText: string
  playStoreAriaLabel: string
}

export function GameCard({
  name,
  summary,
  iconSrc,
  iconAlt,
  playStoreUrl,
  playStoreText,
  playStoreAriaLabel,
}: GameCardProps) {
  return (
    <Card>
      <Header>
        <Icon src={iconSrc} alt={iconAlt} width={72} height={72} />
        <Title>{name}</Title>
      </Header>
      <Summary>{summary}</Summary>
      <Actions>
        <ButtonLink
          href={playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={playStoreAriaLabel}
        >
          {playStoreText}
        </ButtonLink>
      </Actions>
    </Card>
  )
}
