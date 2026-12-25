import { Navigate, Outlet, useParams } from 'react-router-dom'
import { URL_SEGMENTS_TO_LOCALE } from '../constants'
import { SiteLayout } from '../layouts/SiteLayout'
import { I18nProvider } from './I18nProvider'

export function LocaleGate() {
  const { locale: segment } = useParams<{ locale: string }>()
  const locale = segment ? URL_SEGMENTS_TO_LOCALE[segment] : undefined

  if (!locale) {
    return <Navigate to="/" replace />
  }

  return (
    <I18nProvider locale={locale}>
      <SiteLayout>
        <Outlet />
      </SiteLayout>
    </I18nProvider>
  )
}
