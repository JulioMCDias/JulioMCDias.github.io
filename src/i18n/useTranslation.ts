import { useContext } from 'react'
import { I18nContext, type I18nContextValue } from './context'

export function useTranslation(): I18nContextValue {
  const context = useContext(I18nContext)

  if (!context) {
    throw new Error('useTranslation precisa ser usado dentro de I18nProvider')
  }

  return context
}
