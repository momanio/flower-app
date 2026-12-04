import type en from '../i18n/locales/en.json'

export type Language = 'ar' | 'en'
export type ProductId = keyof typeof en.products
export type FlowerTag = Exclude<keyof typeof en.shop.tags, 'all'>
export type OccasionId = Exclude<keyof typeof en.occasions, 'title' | 'intro' | 'all'>
export interface Product {
  id: ProductId
  image: string
  price: number
  tag: FlowerTag
  occasions: OccasionId[]
  badge?: 'new' | 'best'
}
export interface Category {
  id: OccasionId
  cover: ProductId
}
export interface Testimonial {
  id: keyof typeof en.reviews.entries
}
export interface FAQItem {
  id: keyof typeof en.faq.entries
}
export interface CartItem {
  id: ProductId
  quantity: number
}
export interface OrderDetails {
  name: string
  date: string
  address: string
  note: string
}
