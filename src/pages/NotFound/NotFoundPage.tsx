import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { Button } from '../../components/base/Button'
import { useTranslation } from '../../i18n'
import { FONT_SIZES, SPACING } from '../../theme/tokens'
import { buildLocalizedPath } from '../../utils/routes'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.md};
`

const Title = styled.h1`
  font-size: ${FONT_SIZES.xl};
`

const Message = styled.p`
  font-size: ${FONT_SIZES.md};
`

export function NotFoundPage() {
  const navigate = useNavigate()
  const { locale, t } = useTranslation()

  return (
    <Section>
      <Title>{t('notFound.title')}</Title>
      <Message>{t('notFound.message')}</Message>
      <div>
        <Button
          type="button"
          onClick={() => navigate(buildLocalizedPath(locale, 'home'))}
        >
          {t('notFound.backHome')}
        </Button>
      </div>
    </Section>
  )
}
