import { useRef, type Dispatch, type SetStateAction } from 'react'
import { ChevronDown, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useCart } from '../../hooks/useCart'
import { maxQuantity } from '../../context/cartState'
import { useLanguage } from '../../hooks/useLanguage'
import { byProductId } from '../../data/products'
import { buildWhatsAppLink } from '../../lib/whatsapp'
import { formatPrice, studioToday } from '../../lib/format'
import type { OrderDetails } from '../../types'
import { Modal } from '../ui/Modal'

export function CartDrawer({
  onClose,
  details,
  setDetails,
}: {
  onClose: () => void
  details: OrderDetails
  setDetails: Dispatch<SetStateAction<OrderDetails>>
}) {
  const { t, language } = useLanguage()
  const { items, count, total, dispatch } = useCart()
  const formRef = useRef<HTMLFormElement>(null)
  const rows = items.map((item) => {
    const product = byProductId.get(item.id)!
    return {
      ...item,
      product,
      name: t('products.' + item.id + '.name'),
      linePrice: formatPrice(product.price * item.quantity, language),
    }
  })
  const lines = [
    t('messages.opening'),
    ...rows.map((row) =>
      t('messages.item', { name: row.name, quantity: row.quantity, linePrice: row.linePrice }),
    ),
    '',
    t('messages.total', { total: formatPrice(total, language) }),
  ]
  for (const field of ['name', 'date', 'address', 'note'] as const) {
    if (details[field].trim()) lines.push(t('messages.' + field, { value: details[field].trim() }))
  }
  const setField = (key: keyof OrderDetails, value: string) =>
    setDetails((previous) => ({ ...previous, [key]: value }))
  return (
    <Modal labelId="cart-title" className="cart-drawer" onClose={onClose}>
      <div className="drawer-head">
        <h2 id="cart-title">
          {t('cart.title')} <small>({count})</small>
        </h2>
        <button className="icon-btn" onClick={onClose} aria-label={t('common.close')}>
          <X size={22} />
        </button>
      </div>
      {rows.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={44} strokeWidth={1} />
          <h3>{t('cart.empty')}</h3>
          <p>{t('cart.emptyText')}</p>
          <a className="btn btn-dark" href="#bouquets" onClick={onClose}>
            {t('common.back')}
          </a>
        </div>
      ) : (
        <>
          <div className="drawer-scroll">
            <ul className="cart-items">
              {rows.map((row) => (
                <li key={row.id}>
                  <img
                    src={row.product.image + '-small.webp'}
                    width={84}
                    height={96}
                    alt={t('products.' + row.id + '.alt')}
                  />
                  <div className="cart-item-copy">
                    <h3>{row.name}</h3>
                    <bdi>{row.linePrice}</bdi>
                    <div className="stepper">
                      <button
                        onClick={() =>
                          dispatch({ type: 'quantity', id: row.id, quantity: row.quantity - 1 })
                        }
                        disabled={row.quantity === 1}
                        aria-label={t('cart.decrease', { name: row.name })}
                      >
                        <Minus size={15} />
                      </button>
                      <span aria-label={t('cart.quantity')}>{row.quantity}</span>
                      <button
                        onClick={() =>
                          dispatch({ type: 'quantity', id: row.id, quantity: row.quantity + 1 })
                        }
                        disabled={row.quantity >= maxQuantity}
                        aria-label={t('cart.increase', { name: row.name })}
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                  <button
                    className="icon-btn remove-item"
                    onClick={() => dispatch({ type: 'remove', id: row.id })}
                    aria-label={t('cart.remove', { name: row.name })}
                  >
                    <Trash2 size={17} />
                  </button>
                </li>
              ))}
            </ul>
            <form ref={formRef} className="order-details" onSubmit={(e) => e.preventDefault()}>
              <details>
                <summary>
                  {t('cart.details')}
                  <small>{t('cart.detailsHint')}</small>
                  <ChevronDown size={16} />
                </summary>
                <div className="order-fields">
                  {(['name', 'date', 'address', 'note'] as const).map((field) => (
                    <label key={field}>
                      {t('cart.' + field)}
                      {field === 'note' ? (
                        <textarea
                          rows={3}
                          maxLength={500}
                          value={details.note}
                          onChange={(e) => setField(field, e.target.value)}
                        />
                      ) : (
                        <input
                          type={field === 'date' ? 'date' : 'text'}
                          min={field === 'date' ? studioToday() : undefined}
                          maxLength={200}
                          autoComplete={
                            field === 'name'
                              ? 'name'
                              : field === 'address'
                                ? 'street-address'
                                : undefined
                          }
                          value={details[field]}
                          onChange={(e) => setField(field, e.target.value)}
                        />
                      )}
                    </label>
                  ))}
                </div>
              </details>
            </form>
          </div>
          <div className="checkout">
            <div>
              <strong>{t('cart.total')}</strong>
              <bdi>{formatPrice(total, language)}</bdi>
            </div>
            <p>{t('cart.fees')}</p>
            <a
              className="btn btn-dark"
              href={buildWhatsAppLink(lines.join('\n'))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (formRef.current && !formRef.current.checkValidity()) {
                  e.preventDefault()
                  formRef.current.querySelector('details')?.setAttribute('open', '')
                  formRef.current.reportValidity()
                }
              }}
            >
              <FaWhatsapp size={20} />
              {t('cart.send')}
            </a>
          </div>
        </>
      )}
    </Modal>
  )
}
