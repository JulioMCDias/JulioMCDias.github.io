import styled from 'styled-components'
import tttEn1 from '../../assets/games/screenshots/tic-tac-toe-3d/en/01.webp'
import tttEn2 from '../../assets/games/screenshots/tic-tac-toe-3d/en/02.webp'
import tttEn3 from '../../assets/games/screenshots/tic-tac-toe-3d/en/03.webp'
import tttEn4 from '../../assets/games/screenshots/tic-tac-toe-3d/en/04.webp'
import tttPt1 from '../../assets/games/screenshots/tic-tac-toe-3d/pt-BR/01.webp'
import tttPt2 from '../../assets/games/screenshots/tic-tac-toe-3d/pt-BR/02.webp'
import tttPt3 from '../../assets/games/screenshots/tic-tac-toe-3d/pt-BR/03.webp'
import tttPt4 from '../../assets/games/screenshots/tic-tac-toe-3d/pt-BR/04.webp'
import icon from '../../assets/games/tic-tac-toe-3d.webp'
import { PLAY_STORE_URLS, type Locale } from '../../constants'
import { useTranslation, type TranslationKey } from '../../i18n'
import { SPACING } from '../../theme/tokens'
import { ContentSection } from '../../components/sections/ContentSection'
import { FeatureList } from '../../components/sections/FeatureList'
import { GameHero } from '../../components/sections/GameHero'
import { ScreenshotGallery } from '../../components/sections/ScreenshotGallery'

const PageStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.xl};
`

const SCREENSHOT_SOURCES: Record<Locale, readonly string[]> = {
  'pt-BR': [tttPt1, tttPt2, tttPt3, tttPt4],
  en: [tttEn1, tttEn2, tttEn3, tttEn4],
}

const SCREENSHOT_ALT_KEYS = [
  'ticTacToe3D.screenshots.1',
  'ticTacToe3D.screenshots.2',
  'ticTacToe3D.screenshots.3',
  'ticTacToe3D.screenshots.4',
] as const satisfies readonly TranslationKey[]

const FEATURE_KEYS = [
  'ticTacToe3D.features.1',
  'ticTacToe3D.features.2',
  'ticTacToe3D.features.3',
  'ticTacToe3D.features.4',
  'ticTacToe3D.features.5',
  'ticTacToe3D.features.6',
  'ticTacToe3D.features.7',
  'ticTacToe3D.features.8',
] as const satisfies readonly TranslationKey[]

const SCREENSHOT_WIDTH = 480
const SCREENSHOT_HEIGHT = 853

export function TicTacToe3DPage() {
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
        iconAlt={t('home.games.ticTacToe3D.iconAlt')}
        title={t('ticTacToe3D.title')}
        lead={t('ticTacToe3D.lead')}
        playStoreUrl={PLAY_STORE_URLS.ticTacToe3D}
        playStoreText={t('games.playStore')}
        playStoreAriaLabel={t('home.games.ticTacToe3D.playStoreLabel')}
      />
      <ContentSection
        title={t('games.aboutTitle')}
        paragraphs={[t('ticTacToe3D.about.1'), t('ticTacToe3D.about.2')]}
      />
      <FeatureList
        title={t('ticTacToe3D.featuresTitle')}
        items={FEATURE_KEYS.map((key) => t(key))}
      />
      <ScreenshotGallery
        title={t('games.screenshotsTitle')}
        layout="portrait"
        screenshots={screenshots}
      />
    </PageStack>
  )
}
