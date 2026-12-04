import { useEffect, useState } from 'react'
import { Menu, ShoppingBag, Sparkle, X } from 'lucide-react'
import { Brand } from '../ui/Brand'
import { LanguageSwitch, WhatsApp } from '../ui/Controls'
import { useLanguage } from '../../hooks/useLanguage'
import { useCart } from '../../hooks/useCart'
import { cn } from '../../lib/cn'
import { Modal } from '../ui/Modal'

const navItems = ['home', 'occasions', 'bouquets', 'studio', 'gallery'] as const

export function Header({ openCart }: { openCart: () => void }) {
  const { t } = useLanguage()
  const { count } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState<string>('home')
  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 32)
      const located = [...navItems]
        .reverse()
        .find((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 155)
      setActive(located ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const resize = () => {
      if (desktop.matches) setMenu(false)
    }
    desktop.addEventListener('change', resize)
    return () => desktop.removeEventListener('change', resize)
  }, [])
  const links = navItems.map((id) => (
    <a
      key={id}
      href={'#' + id}
      aria-current={active === id ? 'location' : undefined}
      onClick={() => setMenu(false)}
    >
      {t('nav.' + id)}
    </a>
  ))
  return (
    <>
      <a href="#main" className="sr-skip btn btn-dark">
        {t('common.skip')}
      </a>
      <div id="home" className="announcement">
        <Sparkle aria-hidden="true" size={11} />
        {t('header.announcement')}
        <Sparkle aria-hidden="true" size={11} />
      </div>
      <header className={cn('header', scrolled && 'scrolled')}>
        <div className="frame header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label={t('common.nav')}>
            {links}
          </nav>
          <div className="header-actions">
            <LanguageSwitch />
            <button
              type="button"
              className="icon-btn bag-trigger"
              onClick={openCart}
              aria-label={t('common.cartCount', { count })}
            >
              <ShoppingBag size={21} strokeWidth={1.5} />
              <span aria-hidden="true">{count}</span>
            </button>
            <WhatsApp className="btn-dark header-order">{t('header.order')}</WhatsApp>
            <button
              type="button"
              className="icon-btn open-menu"
              onClick={() => setMenu(true)}
              aria-expanded={menu}
              aria-label={t('common.menu')}
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>
      {menu && (
        <Modal className="menu-dialog" labelId="menu-label" onClose={() => setMenu(false)}>
          <div className="flex items-center justify-between">
            <h2 id="menu-label">{t('common.nav')}</h2>
            <button
              className="icon-btn"
              onClick={() => setMenu(false)}
              aria-label={t('common.close')}
            >
              <X />
            </button>
          </div>
          <nav aria-label={t('common.nav')}>
            {links}
            <a href="#custom" onClick={() => setMenu(false)}>
              {t('nav.custom')}
            </a>
          </nav>
          <WhatsApp className="btn-dark">{t('header.order')}</WhatsApp>
        </Modal>
      )}
    </>
  )
}
