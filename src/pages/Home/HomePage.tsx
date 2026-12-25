import styled from 'styled-components'
import { useTranslation } from '../../i18n'
import { COLORS, FONT_SIZES, LAYOUT, SPACING } from '../../theme/tokens'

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

export function HomePage() {
  const { t } = useTranslation()

  return (
    <Section>
      <Title>{t('home.title')}</Title>
      <Paragraph>{t('home.subtitle')}</Paragraph>
    </Section>
  )
}
