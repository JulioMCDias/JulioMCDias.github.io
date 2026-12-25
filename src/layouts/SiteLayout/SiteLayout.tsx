import type { ReactNode } from 'react'
import styled from 'styled-components'
import { LanguageSwitcher } from '../../components/base/LanguageSwitcher'
import { useTranslation } from '../../i18n'
import { COLORS, FONT_SIZES, LAYOUT, SPACING } from '../../theme/tokens'

const Shell = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`

const Header = styled.header`
  background: ${COLORS.surface};
  border-bottom: 1px solid ${COLORS.border};
`

const HeaderContent = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${SPACING.md};
  justify-content: space-between;
  margin: 0 auto;
  max-width: ${LAYOUT.maxWidth};
  padding: ${SPACING.md};
`

const Brand = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.xs};
`

const BrandName = styled.strong`
  font-size: ${FONT_SIZES.lg};
`

const BrandTagline = styled.span`
  color: ${COLORS.textMuted};
  font-size: ${FONT_SIZES.sm};
`

const Main = styled.main`
  flex: 1;
  margin: 0 auto;
  max-width: ${LAYOUT.maxWidth};
  padding: ${SPACING.xl} ${SPACING.md};
  width: 100%;
`

const Footer = styled.footer`
  border-top: 1px solid ${COLORS.border};
  color: ${COLORS.textMuted};
  font-size: ${FONT_SIZES.sm};
  padding: ${SPACING.md};
  text-align: center;
`

type SiteLayoutProps = {
  children: ReactNode
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const { t } = useTranslation()

  return (
    <Shell>
      <Header>
        <HeaderContent>
          <Brand>
            <BrandName>{t('site.name')}</BrandName>
            <BrandTagline>{t('site.tagline')}</BrandTagline>
          </Brand>
          <LanguageSwitcher />
        </HeaderContent>
      </Header>
      <Main>{children}</Main>
      <Footer>{t('footer.copyright')}</Footer>
    </Shell>
  )
}
