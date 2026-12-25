import styled from 'styled-components'
import { COLORS, FONT_SIZES, RADII, SPACING } from '../../../theme/tokens'

type ButtonProps = {
  $active?: boolean
}

export const Button = styled.button<ButtonProps>`
  border: 1px solid ${({ $active }) => ($active ? COLORS.primary : COLORS.border)};
  border-radius: ${RADII.sm};
  background: ${({ $active }) => ($active ? COLORS.primary : 'transparent')};
  color: ${({ $active }) => ($active ? COLORS.primaryContrast : COLORS.text)};
  cursor: pointer;
  font-size: ${FONT_SIZES.sm};
  padding: ${SPACING.xs} ${SPACING.sm};

  &:focus-visible {
    outline: 2px solid ${COLORS.primary};
    outline-offset: 2px;
  }
`
