import type { Language } from '../types'

export const site = {
  shopNameKey: 'brand.name',
  whatsappNumber: '9665XXXXXXXX',
  currency: 'SAR',
  addressKey: 'delivery.location',
  timeZone: 'Asia/Riyadh',
  workingHours: [
    { daysKey: 'delivery.regular', open: '09:00', close: '22:00' },
    { daysKey: 'delivery.friday', open: '14:00', close: '22:00' },
  ],
  cities: ['riyadh', 'jeddah', 'dammam'],
  social: { instagram: 'https://www.instagram.com/' },
} as const
export const localeFor: Record<Language, string> = { ar: 'ar-SA-u-nu-latn', en: 'en-SA-u-nu-latn' }
