import { useTranslation } from 'react-i18next'
import type { Language } from '../types'

export function useLanguage() {
  const { t, i18n } = useTranslation()
  const language: Language = i18n.resolvedLanguage === 'en' ? 'en' : 'ar'
  const direction: 'rtl' | 'ltr' = language === 'ar' ? 'rtl' : 'ltr'
  return {
    t,
    language,
    direction,
    setLanguage: (value: Language) => void i18n.changeLanguage(value),
  }
}
