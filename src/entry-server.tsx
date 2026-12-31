import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { ServerStyleSheet, StyleSheetManager } from 'styled-components'
import { AppRoutes } from './App'
import {
  LOCALES,
  LOCALE_URL_SEGMENTS,
  ROUTE_SLUGS,
} from './constants'
import { GlobalStyle } from './global-styles'

export function getPrerenderPaths(): string[] {
  return LOCALES.flatMap((locale) =>
    Object.values(ROUTE_SLUGS).map((slug) => {
      const localeSegment = LOCALE_URL_SEGMENTS[locale]
      return slug ? `/${localeSegment}/${slug}` : `/${localeSegment}`
    }),
  )
}

export function render(url: string) {
  const sheet = new ServerStyleSheet()

  try {
    const html = renderToString(
      <StyleSheetManager sheet={sheet.instance}>
        <GlobalStyle />
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </StyleSheetManager>,
    )

    return { html, styles: sheet.getStyleTags() }
  } finally {
    sheet.seal()
  }
}
