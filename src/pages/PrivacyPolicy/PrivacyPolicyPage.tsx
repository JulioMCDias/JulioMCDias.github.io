import styled from 'styled-components'
import { PolicySection } from '../../components/sections/PolicySection'
import {
  CONTACT_EMAIL,
  THIRD_PARTY_PRIVACY_URLS,
} from '../../constants'
import { useTranslation, type TranslationKey } from '../../i18n'
import {
  COLORS,
  FONT_SIZES,
  LAYOUT,
  SPACING,
} from '../../theme/tokens'

const PageStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.xl};
`

const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.sm};
`

const Title = styled.h1`
  font-size: ${FONT_SIZES.xl};
`

const Updated = styled.p`
  color: ${COLORS.textMuted};
  font-size: ${FONT_SIZES.sm};
`

const Intro = styled.p`
  color: ${COLORS.textMuted};
  line-height: 1.5;
  max-width: ${LAYOUT.textMaxWidth};
`

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.xs};
  padding-left: ${SPACING.lg};
`

const Link = styled.a`
  color: ${COLORS.primary};
  overflow-wrap: anywhere;
  text-underline-offset: 2px;

  &:focus-visible {
    outline: 2px solid ${COLORS.primary};
    outline-offset: 2px;
  }
`

const THIRD_PARTY_LINKS = [
  {
    key: 'privacy.thirdParty.googlePlayServices',
    href: THIRD_PARTY_PRIVACY_URLS.googlePlayServices,
  },
  {
    key: 'privacy.thirdParty.admob',
    href: THIRD_PARTY_PRIVACY_URLS.admob,
  },
  {
    key: 'privacy.thirdParty.firebaseAnalytics',
    href: THIRD_PARTY_PRIVACY_URLS.firebaseAnalytics,
  },
] as const satisfies readonly { key: TranslationKey; href: string }[]

const PROVIDER_REASON_KEYS = [
  'privacy.providers.item.1',
  'privacy.providers.item.2',
  'privacy.providers.item.3',
  'privacy.providers.item.4',
] as const satisfies readonly TranslationKey[]

const LGPD_RIGHT_KEYS = [
  'privacy.lgpd.rights.1',
  'privacy.lgpd.rights.2',
  'privacy.lgpd.rights.3',
  'privacy.lgpd.rights.4',
  'privacy.lgpd.rights.5',
] as const satisfies readonly TranslationKey[]

export function PrivacyPolicyPage() {
  const { t } = useTranslation()

  return (
    <PageStack>
      <Header>
        <Title>{t('privacy.title')}</Title>
        <Updated>{t('privacy.updated')}</Updated>
        <Intro>{t('privacy.intro')}</Intro>
      </Header>

      <PolicySection title={t('privacy.collectionTitle')}>
        <p>{t('privacy.collection.1')}</p>
        <p>{t('privacy.collection.2')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.thirdPartyTitle')}>
        <p>{t('privacy.thirdParty.intro')}</p>
        <List>
          {THIRD_PARTY_LINKS.map(({ key, href }) => (
            <li key={href}>
              <Link href={href} target="_blank" rel="noopener noreferrer">
                {t(key)}
              </Link>
            </li>
          ))}
        </List>
      </PolicySection>

      <PolicySection title={t('privacy.consentTitle')}>
        <p>{t('privacy.consent.1')}</p>
        <p>{t('privacy.consent.2')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.logDataTitle')}>
        <p>{t('privacy.logData')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.cookiesTitle')}>
        <p>{t('privacy.cookies.1')}</p>
        <p>{t('privacy.cookies.2')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.providersTitle')}>
        <p>{t('privacy.providers.intro')}</p>
        <List>
          {PROVIDER_REASON_KEYS.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </List>
        <p>{t('privacy.providers.note')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.securityTitle')}>
        <p>{t('privacy.security')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.linksTitle')}>
        <p>{t('privacy.links')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.childrenTitle')}>
        <p>{t('privacy.children')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.lgpdTitle')}>
        <p>{t('privacy.lgpd.1')}</p>
        <p>{t('privacy.lgpd.intro')}</p>
        <List>
          {LGPD_RIGHT_KEYS.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </List>
        <p>{t('privacy.lgpd.2')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.changesTitle')}>
        <p>{t('privacy.changes')}</p>
      </PolicySection>

      <PolicySection title={t('privacy.contactTitle')}>
        <p>{t('privacy.contact.intro')}</p>
        <p>
          <Link href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Link>
        </p>
      </PolicySection>
    </PageStack>
  )
}
