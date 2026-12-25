import { createGlobalStyle } from 'styled-components'
import { COLORS, FONT_FAMILY } from './theme/tokens'

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    background: ${COLORS.background};
    color: ${COLORS.text};
    font-family: ${FONT_FAMILY};
  }

  a {
    color: inherit;
  }
`
