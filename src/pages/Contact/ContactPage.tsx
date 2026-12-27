import styled from 'styled-components'
import { PageIntro } from '../../components/base/PageIntro'
import { ContactCard } from '../../components/sections/ContactCard'
import { CONTACT_EMAIL } from '../../constants'
import { useTranslation } from '../../i18n'
import { SPACING } from '../../theme/tokens'

const PageStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.xl};
`

export function ContactPage() {
  const { t } = useTranslation()

  return (
    <PageStack>
      <PageIntro
        title={t('contact.title')}
        description={t('contact.description')}
      />
      <ContactCard
        title={t('contact.emailTitle')}
        intro={t('contact.emailIntro')}
        email={CONTACT_EMAIL}
        note={t('contact.note')}
      />
    </PageStack>
  )
}
