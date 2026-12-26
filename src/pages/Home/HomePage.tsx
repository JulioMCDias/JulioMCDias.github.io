import { PageIntro } from '../../components/base/PageIntro'
import { useTranslation } from '../../i18n'

export function HomePage() {
  const { t } = useTranslation()

  return <PageIntro title={t('home.title')} description={t('home.subtitle')} />
}
