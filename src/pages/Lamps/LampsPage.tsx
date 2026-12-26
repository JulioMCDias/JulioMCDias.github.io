import { PageIntro } from '../../components/base/PageIntro'
import { useTranslation } from '../../i18n'

export function LampsPage() {
  const { t } = useTranslation()

  return <PageIntro title={t('lamps.title')} description={t('lamps.placeholder')} />
}
