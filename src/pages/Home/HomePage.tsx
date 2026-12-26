import styled from 'styled-components'
import { PageIntro } from '../../components/base/PageIntro'
import { GameShowcase } from '../../components/sections/GameShowcase'
import { useTranslation } from '../../i18n'
import { SPACING } from '../../theme/tokens'

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.xl};
`

export function HomePage() {
  const { t } = useTranslation()

  return (
    <Content>
      <PageIntro title={t('home.title')} description={t('home.subtitle')} />
      <GameShowcase />
    </Content>
  )
}
