import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ar from './locales/ar.json'
import en from './locales/en.json'
import { readStored, writeStored } from '../lib/storage'
import type { Language } from '../types'

const storageKey = 'batlah.language'
const initialLanguage: Language = readStored(storageKey) === 'en' ? 'en' : 'ar'

function updateDocument(language: string) {
  const lang: Language = language === 'en' ? 'en' : 'ar'
  const copy = lang === 'ar' ? ar : en
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title = copy.meta.title
  for (const [selector, content] of [
    ['meta[name="description"]', copy.meta.description],
    ['meta[property="og:title"]', copy.meta.title],
    ['meta[property="og:description"]', copy.meta.description],
    ['meta[property="og:locale"]', lang === 'ar' ? 'ar_SA' : 'en_SA'],
    ['meta[property="og:image:alt"]', copy.hero.alt],
  ])
    document.querySelector(selector)?.setAttribute('content', content)
  writeStored(storageKey, lang)
}

i18n.on('languageChanged', updateDocument)
void i18n.use(initReactI18next).init({
  lng: initialLanguage,
  fallbackLng: 'ar',
  supportedLngs: ['ar', 'en'],
  resources: { ar: { translation: ar }, en: { translation: en } },
  interpolation: { escapeValue: false },
  initAsync: false,
})
export default i18n
