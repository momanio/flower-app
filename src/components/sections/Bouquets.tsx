import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useMotionPreference } from '../../hooks/useMotionPreference'
import { Check, Plus, X } from 'lucide-react'
import { products, tags } from '../../data/products'
import { useCart } from '../../hooks/useCart'
import { useLanguage } from '../../hooks/useLanguage'
import { maxQuantity } from '../../context/cartState'
import { formatPrice } from '../../lib/format'
import { Photo, WhatsApp } from '../ui/Controls'
import type { OccasionId, Product, FlowerTag } from '../../types'

function ProductCard({ product }: { product: Product }) {
  const { t, language } = useLanguage()
  const { dispatch, items } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const name = t('products.' + product.id + '.name')
  const price = formatPrice(product.price, language)
  const atLimit = (items.find((item) => item.id === product.id)?.quantity ?? 0) >= maxQuantity
  function add() {
    dispatch({ type: 'add', id: product.id })
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1600)
  }
  return (
    <article id={'product-' + product.id} className="product-card">
      <div className="product-photo">
        <Photo
          base={product.image}
          alt={t('products.' + product.id + '.alt')}
          sizes="(max-width: 560px) 95vw, (max-width: 960px) 46vw, 24vw"
        />
        {product.badge && (
          <span className={'product-badge ' + product.badge}>{t('shop.' + product.badge)}</span>
        )}
      </div>
      <div className="product-info">
        <div className="product-line">
          <h3 className="product-title">{name}</h3>
          <bdi className="price">{price}</bdi>
        </div>
        <p>{t('products.' + product.id + '.description')}</p>
        <div className="product-actions">
          <button
            className="btn btn-dark"
            onClick={add}
            disabled={atLimit}
            aria-label={atLimit ? t('cart.limit', { name }) : undefined}
          >
            {added ? <Check size={16} /> : <Plus size={16} />}
            {t(added ? 'shop.added' : 'shop.add')}
          </button>
          <WhatsApp
            className="product-wa"
            message={t('messages.single', { name, price, total: price, quantity: 1 })}
          >
            {t('shop.order')}
          </WhatsApp>
        </div>
        <span className="sr-only" role="status">
          {added ? t('cart.added', { name }) : ''}
        </span>
      </div>
    </article>
  )
}

export function Bouquets({
  occasion,
  tag,
  onTag,
  onClear,
}: {
  occasion: OccasionId | null
  tag: FlowerTag | 'all'
  onTag: (tag: FlowerTag | 'all') => void
  onClear: () => void
}) {
  const { t } = useLanguage()
  const reduced = useMotionPreference()
  const shown = products.filter(
    (product) =>
      (!occasion || product.occasions.includes(occasion)) && (tag === 'all' || tag === product.tag),
  )
  const cards = shown.map((product) => <ProductCard key={product.id} product={product} />)
  return (
    <section id="bouquets" className="collection section" aria-labelledby="shop-heading">
      <div className="frame">
        <div className="section-head">
          <div>
            <h2 id="shop-heading">{t('shop.title')}</h2>
            <p className="subtext">{t('shop.intro')}</p>
          </div>
        </div>
        <div className="filters" role="group" aria-label={t('shop.filters')}>
          {tags.map((value) => (
            <button key={value} onClick={() => onTag(value)} aria-pressed={tag === value}>
              {t('shop.tags.' + value)}
            </button>
          ))}
        </div>
        {occasion && (
          <button className="occasion-filter" onClick={onClear}>
            {t('shop.active', { name: t('occasions.' + occasion) })}
            <span className="sr-only">{t('shop.clear')}</span>
            <X size={15} />
          </button>
        )}
        {reduced ? (
          <div className="product-grid">{cards}</div>
        ) : (
          <motion.div
            key={(occasion ?? '') + tag}
            className="product-grid"
            initial={{ opacity: 0.65, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {cards}
          </motion.div>
        )}
        {shown.length === 0 && (
          <div className="empty-filter">
            <p>{t('shop.none')}</p>
            <button
              className="text-link"
              onClick={() => {
                onClear()
                onTag('all')
              }}
            >
              {t('shop.reset')}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
