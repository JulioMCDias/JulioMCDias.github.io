import styled from 'styled-components'
import lampsIcon from '../../../assets/games/lamps.webp'
import ticTacToeIcon from '../../../assets/games/tic-tac-toe-3d.webp'
import { PLAY_STORE_URLS } from '../../../constants'
import { useTranslation, type TranslationKey } from '../../../i18n'
import { BREAKPOINTS, FONT_SIZES, SPACING } from '../../../theme/tokens'
import { GameCard } from '../GameCard'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.lg};
`

const Title = styled.h2`
  font-size: ${FONT_SIZES.lg};
`

const Grid = styled.div`
  display: grid;
  gap: ${SPACING.lg};
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (max-width: ${BREAKPOINTS.sm}) {
    grid-template-columns: 1fr;
  }
`

type GameEntry = {
  key: string
  iconSrc: string
  titleKey: TranslationKey
  summaryKey: TranslationKey
  iconAltKey: TranslationKey
  playStoreLabelKey: TranslationKey
  playStoreUrl: string
}

const GAMES: readonly GameEntry[] = [
  {
    key: 'ticTacToe3D',
    iconSrc: ticTacToeIcon,
    titleKey: 'ticTacToe3D.title',
    summaryKey: 'home.games.ticTacToe3D.summary',
    iconAltKey: 'home.games.ticTacToe3D.iconAlt',
    playStoreLabelKey: 'home.games.ticTacToe3D.playStoreLabel',
    playStoreUrl: PLAY_STORE_URLS.ticTacToe3D,
  },
  {
    key: 'lamps',
    iconSrc: lampsIcon,
    titleKey: 'lamps.title',
    summaryKey: 'home.games.lamps.summary',
    iconAltKey: 'home.games.lamps.iconAlt',
    playStoreLabelKey: 'home.games.lamps.playStoreLabel',
    playStoreUrl: PLAY_STORE_URLS.lamps,
  },
]

export function GameShowcase() {
  const { t } = useTranslation()

  return (
    <Section aria-labelledby="home-games-title">
      <Title id="home-games-title">{t('home.games.title')}</Title>
      <Grid>
        {GAMES.map((game) => (
          <GameCard
            key={game.key}
            name={t(game.titleKey)}
            summary={t(game.summaryKey)}
            iconSrc={game.iconSrc}
            iconAlt={t(game.iconAltKey)}
            playStoreUrl={game.playStoreUrl}
            playStoreText={t('home.games.playStore')}
            playStoreAriaLabel={t(game.playStoreLabelKey)}
          />
        ))}
      </Grid>
    </Section>
  )
}
