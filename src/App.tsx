import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LocaleGate, RootRedirect } from './i18n'
import { HomePage } from './pages/Home'
import { NotFoundPage } from './pages/NotFound'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:locale" element={<LocaleGate />}>
          <Route index element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
