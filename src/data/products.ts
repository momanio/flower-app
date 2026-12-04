import type { Product, ProductId } from '../types'

const collection: Omit<Product, 'image'>[] = [
  {
    id: 'garden-whisper',
    price: 285,
    tag: 'roses',
    occasions: ['wedding', 'anniversary', 'birthday'],
    badge: 'best',
  },
  { id: 'velvet-letter', price: 250, tag: 'roses', occasions: ['anniversary', 'wedding'] },
  {
    id: 'first-light',
    price: 195,
    tag: 'tulips',
    occasions: ['newborn', 'birthday'],
    badge: 'new',
  },
  {
    id: 'keepsake-box',
    price: 320,
    tag: 'boxes',
    occasions: ['newborn', 'corporate', 'anniversary'],
    badge: 'best',
  },
  { id: 'sunlit-achievement', price: 185, tag: 'mixed', occasions: ['graduation', 'birthday'] },
  { id: 'ivory-hush', price: 270, tag: 'mixed', occasions: ['condolence', 'wedding'] },
  {
    id: 'birthday-confetti',
    price: 215,
    tag: 'mixed',
    occasions: ['birthday', 'graduation'],
    badge: 'new',
  },
  { id: 'studio-green', price: 165, tag: 'plants', occasions: ['corporate', 'condolence'] },
]
export const products: Product[] = collection.map((product) => ({
  ...product,
  image: '/images/' + product.id,
}))
export const byProductId = new Map<ProductId, Product>(
  products.map((product) => [product.id, product]),
)
export const tags = ['all', 'roses', 'tulips', 'mixed', 'boxes', 'plants'] as const
