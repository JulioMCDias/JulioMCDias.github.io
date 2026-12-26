import styled from 'styled-components'
import {
  COLORS,
  FONT_SIZES,
  LAYOUT,
  RADII,
  SPACING,
} from '../../../theme/tokens'
import { ButtonLink } from '../../base/ButtonLink'

const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.md};
`

const Identity = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${SPACING.md};
`

const Icon = styled.img`
  border: 1px solid ${COLORS.border};
  border-radius: ${RADII.md};
  flex-shrink: 0;
  height: 5rem;
  object-fit: cover;
  width: 5rem;
`

const Title = styled.h1`
  font-size: ${FONT_SIZES.xl};
`

const Lead = styled.p`
  color: ${COLORS.textMuted};
  font-size: ${FONT_SIZES.lg};
  line-height: 1.5;
  max-width: ${LAYOUT.textMaxWidth};
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${SPACING.sm};
`

type GameHeroProps = {
  iconSrc: string
  iconAlt: string
  title: string
  lead: string
  playStoreUrl: string
  playStoreText: string
  playStoreAriaLabel: string
}

export function GameHero({
  iconSrc,
  iconAlt,
  title,
  lead,
  playStoreUrl,
  playStoreText,
  playStoreAriaLabel,
}: GameHeroProps) {
  return (
    <Header>
      <Identity>
        <Icon src={iconSrc} alt={iconAlt} width={80} height={80} />
        <Title>{title}</Title>
      </Identity>
      <Lead>{lead}</Lead>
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
    </Header>
  )
}
