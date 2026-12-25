import styled from 'styled-components'
import { LOCALES, type Locale } from '../../../constants'
import { useTranslation, type TranslationKey } from '../../../i18n'
import { COLORS, FONT_SIZES, SPACING } from '../../../theme/tokens'
import { Button } from '../Button'
import { Icon } from '../Icon'

const LANGUAGE_LABEL_KEYS: Record<Locale, TranslationKey> = {
  'pt-BR': 'language.pt',
  en: 'language.en',
}

const LANGUAGE_SHORT_KEYS: Record<Locale, TranslationKey> = {
  'pt-BR': 'language.short.pt',
  en: 'language.short.en',
}

const Wrapper = styled.div`
  align-items: center;
  display: flex;
  gap: ${SPACING.sm};
`

const Label = styled.span`
  align-items: center;
  color: ${COLORS.textMuted};
  display: inline-flex;
  font-size: ${FONT_SIZES.sm};
  gap: ${SPACING.xs};
`

const Buttons = styled.div`
  display: flex;
  gap: ${SPACING.xs};
`

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useTranslation()

  return (
    <Wrapper>
      <Label>
        <Icon name="globe" width={16} height={16} aria-hidden="true" />
        {t('language.label')}
      </Label>
      <Buttons>
        {LOCALES.map((option) => (
          <Button
            key={option}
            type="button"
            $active={option === locale}
            aria-label={t(LANGUAGE_LABEL_KEYS[option])}
            aria-pressed={option === locale}
            onClick={() => setLocale(option)}
          >
            {t(LANGUAGE_SHORT_KEYS[option])}
          </Button>
        ))}
      </Buttons>
    </Wrapper>
  )
}
