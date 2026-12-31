import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ROUTE_SLUGS } from './constants'
import { LocaleGate, RootRedirect } from './i18n'
import { ContactPage } from './pages/Contact'
import { HomePage } from './pages/Home'
import { LampsPage } from './pages/Lamps'
import { NotFoundPage } from './pages/NotFound'
import { PrivacyPolicyPage } from './pages/PrivacyPolicy'
import { TicTacToe3DPage } from './pages/TicTacToe3D'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/:locale" element={<LocaleGate />}>
        <Route index element={<HomePage />} />
        <Route path={ROUTE_SLUGS.ticTacToe3D} element={<TicTacToe3DPage />} />
        <Route path={ROUTE_SLUGS.lamps} element={<LampsPage />} />
        <Route path={ROUTE_SLUGS.privacyPolicy} element={<PrivacyPolicyPage />} />
        <Route path={ROUTE_SLUGS.contact} element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
