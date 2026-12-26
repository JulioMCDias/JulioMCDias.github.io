import styled from 'styled-components'
import lampsEn1 from '../../assets/games/screenshots/lamps/en/01.webp'
import lampsEn2 from '../../assets/games/screenshots/lamps/en/02.webp'
import lampsEn3 from '../../assets/games/screenshots/lamps/en/03.webp'
import lampsEn4 from '../../assets/games/screenshots/lamps/en/04.webp'
import lampsPt1 from '../../assets/games/screenshots/lamps/pt-BR/01.webp'
import lampsPt2 from '../../assets/games/screenshots/lamps/pt-BR/02.webp'
import lampsPt3 from '../../assets/games/screenshots/lamps/pt-BR/03.webp'
import lampsPt4 from '../../assets/games/screenshots/lamps/pt-BR/04.webp'
import icon from '../../assets/games/lamps.webp'
import { PLAY_STORE_URLS, type Locale } from '../../constants'
import { useTranslation, type TranslationKey } from '../../i18n'
import { SPACING } from '../../theme/tokens'
import { ContentSection } from '../../components/sections/ContentSection'
import { GameHero } from '../../components/sections/GameHero'
import { ScreenshotGallery } from '../../components/sections/ScreenshotGallery'

const PageStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.xl};
`

const SCREENSHOT_SOURCES: Record<Locale, readonly string[]> = {
  'pt-BR': [lampsPt1, lampsPt2, lampsPt3, lampsPt4],
  en: [lampsEn1, lampsEn2, lampsEn3, lampsEn4],
}

const SCREENSHOT_ALT_KEYS = [
  'lamps.screenshots.1',
  'lamps.screenshots.2',
  'lamps.screenshots.3',
  'lamps.screenshots.4',
] as const satisfies readonly TranslationKey[]

const SCREENSHOT_WIDTH = 960
const SCREENSHOT_HEIGHT = 536

export function LampsPage() {
  const { locale, t } = useTranslation()
  const screenshots = SCREENSHOT_SOURCES[locale].map((src, index) => ({
    src,
    alt: t(SCREENSHOT_ALT_KEYS[index]),
    width: SCREENSHOT_WIDTH,
    height: SCREENSHOT_HEIGHT,
  }))

  return (
    <PageStack>
      <GameHero
        iconSrc={icon}
        iconAlt={t('home.games.lamps.iconAlt')}
        title={t('lamps.title')}
        lead={t('lamps.lead')}
        playStoreUrl={PLAY_STORE_URLS.lamps}
        playStoreText={t('games.playStore')}
        playStoreAriaLabel={t('home.games.lamps.playStoreLabel')}
      />
      <ContentSection
        title={t('games.aboutTitle')}
        paragraphs={[t('lamps.about')]}
      />
      <ContentSection
        title={t('lamps.rulesTitle')}
        paragraphs={[t('lamps.rules')]}
      />
      <ContentSection
        title={t('lamps.campaignTitle')}
        paragraphs={[t('lamps.campaign')]}
      />
      <ScreenshotGallery
        title={t('games.screenshotsTitle')}
        layout="landscape"
        screenshots={screenshots}
      />
    </PageStack>
  )
}
