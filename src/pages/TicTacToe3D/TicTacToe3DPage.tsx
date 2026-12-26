import { PageIntro } from '../../components/base/PageIntro'
import { useTranslation } from '../../i18n'

export function TicTacToe3DPage() {
  const { t } = useTranslation()

  return (
    <PageIntro
      title={t('ticTacToe3D.title')}
      description={t('ticTacToe3D.placeholder')}
    />
  )
}
