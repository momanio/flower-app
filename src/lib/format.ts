import { site, localeFor } from '../config/site'
import type { Language } from '../types'
import i18n from '../i18n'

export function formatPrice(value: number, language: Language) {
  const currency = i18n.getFixedT(language)('common.currency')
  return new Intl.NumberFormat(localeFor[language], {
    style: 'currency',
    currency: site.currency,
    currencyDisplay: 'code',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })
    .formatToParts(value)
    .map((part) => (part.type === 'currency' ? currency : part.value))
    .join('')
}
export function studioToday() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: site.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}
