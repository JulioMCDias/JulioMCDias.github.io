import { PageIntro } from '../../components/base/PageIntro'
import { useTranslation } from '../../i18n'

export function PrivacyPolicyPage() {
  const { t } = useTranslation()

  return (
    <PageIntro
      title={t('privacy.title')}
      description={t('privacy.placeholder')}
    />
  )
}
