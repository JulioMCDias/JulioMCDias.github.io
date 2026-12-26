import type { ReactNode } from 'react'
import { Link, NavLink as RouterNavLink } from 'react-router-dom'
import styled from 'styled-components'
import { LanguageSwitcher } from '../../components/base/LanguageSwitcher'
import { useTranslation } from '../../i18n'
import {
  BREAKPOINTS,
  COLORS,
  FONT_SIZES,
  LAYOUT,
  SPACING,
} from '../../theme/tokens'
import { buildLocalizedPath } from '../../utils/routes'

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

  @media (max-width: ${BREAKPOINTS.sm}) {
    align-items: flex-start;
    flex-direction: column;
  }
`

const Brand = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.xs};
  text-decoration: none;
`

const BrandName = styled.strong`
  font-size: ${FONT_SIZES.lg};
`

const BrandTagline = styled.span`
  color: ${COLORS.textMuted};
  font-size: ${FONT_SIZES.sm};
`

const HeaderActions = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${SPACING.md};
  justify-content: space-between;

  @media (max-width: ${BREAKPOINTS.sm}) {
    align-items: flex-start;
    flex-direction: column;
    gap: ${SPACING.sm};
    width: 100%;
  }
`

const MainNav = styled.nav`
  width: 100%;

  @media (min-width: ${BREAKPOINTS.sm}) {
    width: auto;
  }
`

const NavList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${SPACING.sm} ${SPACING.md};
  list-style: none;
`

const navLinkStyles = `
  border-bottom: 2px solid transparent;
  color: ${COLORS.textMuted};
  font-size: ${FONT_SIZES.sm};
  padding: ${SPACING.xs} 0;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    color: ${COLORS.text};
  }

  &[aria-current='page'] {
    border-bottom-color: ${COLORS.primary};
    color: ${COLORS.text};
  }
`

const NavLink = styled(RouterNavLink)`
  ${navLinkStyles}
`

const Footer = styled.footer`
  align-items: center;
  border-top: 1px solid ${COLORS.border};
  color: ${COLORS.textMuted};
  display: flex;
  flex-direction: column;
  font-size: ${FONT_SIZES.sm};
  gap: ${SPACING.sm};
  padding: ${SPACING.md};
  text-align: center;
`

const FooterNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: ${SPACING.md};
  justify-content: center;
`

const FooterLink = styled(Link)`
  ${navLinkStyles}
`

const Main = styled.main`
  flex: 1;
  margin: 0 auto;
  max-width: ${LAYOUT.maxWidth};
  padding: ${SPACING.xl} ${SPACING.md};
  width: 100%;
`

type SiteLayoutProps = {
  children: ReactNode
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const { locale, t } = useTranslation()

  const homePath = buildLocalizedPath(locale, 'home')
  const ticTacToePath = buildLocalizedPath(locale, 'ticTacToe3D')
  const lampsPath = buildLocalizedPath(locale, 'lamps')
  const privacyPath = buildLocalizedPath(locale, 'privacyPolicy')
  const contactPath = buildLocalizedPath(locale, 'contact')

  return (
    <Shell>
      <Header>
        <HeaderContent>
          <Brand to={homePath}>
            <BrandName>{t('site.name')}</BrandName>
            <BrandTagline>{t('site.tagline')}</BrandTagline>
          </Brand>
          <HeaderActions>
            <MainNav aria-label={t('nav.label')}>
              <NavList>
                <li>
                  <NavLink to={homePath} end>
                    {t('nav.home')}
                  </NavLink>
                </li>
                <li>
                  <NavLink to={ticTacToePath}>{t('nav.ticTacToe3D')}</NavLink>
                </li>
                <li>
                  <NavLink to={lampsPath}>{t('nav.lamps')}</NavLink>
                </li>
                <li>
                  <NavLink to={privacyPath}>{t('nav.privacy')}</NavLink>
                </li>
                <li>
                  <NavLink to={contactPath}>{t('nav.contact')}</NavLink>
                </li>
              </NavList>
            </MainNav>
            <LanguageSwitcher />
          </HeaderActions>
        </HeaderContent>
      </Header>
      <Main>{children}</Main>
      <Footer>
        <FooterNav aria-label={t('footer.navLabel')}>
          <FooterLink to={privacyPath}>{t('nav.privacy')}</FooterLink>
          <FooterLink to={contactPath}>{t('nav.contact')}</FooterLink>
        </FooterNav>
        <span>{t('footer.copyright')}</span>
      </Footer>
    </Shell>
  )
}
