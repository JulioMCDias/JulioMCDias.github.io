import {
  LOCALE_URL_SEGMENTS,
  ROUTE_SLUGS,
  type Locale,
  type RouteKey,
} from '../constants'

export function buildLocalizedPath(locale: Locale, routeKey: RouteKey): string {
  const localeSegment = LOCALE_URL_SEGMENTS[locale]
  const slug = ROUTE_SLUGS[routeKey]

  return slug ? `/${localeSegment}/${slug}` : `/${localeSegment}`
}

export function switchLocaleInPath(pathname: string, locale: Locale): string {
  const segments = pathname.split('/')
  segments[1] = LOCALE_URL_SEGMENTS[locale]

  return segments.join('/')
}
