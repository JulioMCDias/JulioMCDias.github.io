import { PageIntro } from '../../components/base/PageIntro'
import { useTranslation } from '../../i18n'

export function ContactPage() {
  const { t } = useTranslation()

  return (
    <PageIntro title={t('contact.title')} description={t('contact.placeholder')} />
  )
}
