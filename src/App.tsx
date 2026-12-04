import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Occasions } from './components/sections/Occasions'
import { Bouquets } from './components/sections/Bouquets'
import { CustomBouquet } from './components/sections/CustomBouquet'
import { Studio } from './components/sections/Studio'
import { Gallery } from './components/sections/Gallery'
import { Testimonials } from './components/sections/Testimonials'
import { Visit } from './components/sections/Visit'
import { WhatsApp } from './components/ui/Controls'
import { CartDrawer } from './components/cart/CartDrawer'
import { CartProvider } from './context/CartContext'
import { useLanguage } from './hooks/useLanguage'
import type { FlowerTag, OccasionId, OrderDetails } from './types'
import './App.css'

export default function App() {
  const { t } = useLanguage()
  const [cartOpen, setCartOpen] = useState(false)
  const [occasion, setOccasion] = useState<OccasionId | null>(null)
  const [tag, setTag] = useState<FlowerTag | 'all'>('all')
  const [details, setDetails] = useState<OrderDetails>({
    name: '',
    date: '',
    address: '',
    note: '',
  })
  const selectOccasion = (value: OccasionId | null) => {
    setOccasion(value)
    setTag('all')
  }

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <Header openCart={() => setCartOpen(true)} />
        <main id="main">
          <Hero showFeatured={() => selectOccasion(null)} />
          <Occasions select={selectOccasion} />
          <Bouquets
            occasion={occasion}
            tag={tag}
            onTag={setTag}
            onClear={() => setOccasion(null)}
          />
          <CustomBouquet />
          <Studio />
          <Gallery />
          <Testimonials />
          <Visit />
        </main>
        <Footer />
        <WhatsApp className="floating-wa" label={t('header.order')} />
        {cartOpen && (
          <CartDrawer
            onClose={() => setCartOpen(false)}
            details={details}
            setDetails={setDetails}
          />
        )}
      </CartProvider>
    </MotionConfig>
  )
}
