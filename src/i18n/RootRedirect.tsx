import { Navigate } from 'react-router-dom'
import { LOCALE_URL_SEGMENTS } from '../constants'
import { resolveInitialLocale } from './context'

export function RootRedirect() {
  const locale = resolveInitialLocale()

  return <Navigate to={`/${LOCALE_URL_SEGMENTS[locale]}`} replace />
}
