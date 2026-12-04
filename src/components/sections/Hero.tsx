import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useMotionPreference } from '../../hooks/useMotionPreference'
import { Flower2, Gift, Truck } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { Arrow, WhatsApp } from '../ui/Controls'

const trust = [
  { Icon: Truck, id: 'delivery' },
  { Icon: Flower2, id: 'fresh' },
  { Icon: Gift, id: 'gift' },
]

export function Hero({ showFeatured }: { showFeatured: () => void }) {
  const { t } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const reduced = useMotionPreference()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const shift = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])
  const photo = (
    <img
      src="/images/seasonal-garden.webp"
      srcSet="/images/seasonal-garden-medium.webp 1100w, /images/seasonal-garden.webp 1983w"
      sizes="100vw"
      alt={t('hero.alt')}
      width={1983}
      height={793}
      fetchPriority="high"
    />
  )
  return (
    <section className="hero" ref={ref} aria-labelledby="hero-heading">
      {reduced ? (
        <div className="hero-photo">{photo}</div>
      ) : (
        <motion.div className="hero-photo" style={{ y: shift }}>
          {photo}
        </motion.div>
      )}
      <div className="hero-shade" />
      <div className="frame hero-frame">
        <div className="hero-content">
          <div className="flourish" aria-hidden="true">
            <span />
            <Flower2 size={20} strokeWidth={1.2} />
            <span />
          </div>
          <h1 id="hero-heading">
            <span>{t('hero.line1')}</span>
            <em>{t('hero.line2')}</em>
          </h1>
          <p>{t('hero.description')}</p>
          <div className="hero-actions">
            <a href="#bouquets" className="btn btn-blush">
              {t('hero.shop')}
              <Arrow />
            </a>
            <WhatsApp className="btn-glass">{t('hero.order')}</WhatsApp>
          </div>
          <ul className="hero-trust">
            {trust.map(({ Icon, id }) => (
              <li key={id}>
                <Icon aria-hidden="true" size={17} strokeWidth={1.5} />
                {t('hero.' + id)}
              </li>
            ))}
          </ul>
        </div>
        <a href="#product-garden-whisper" onClick={showFeatured} className="season-caption">
          <span className="caption-line" />
          <span>
            <small>{t('hero.caption')}</small>
            <strong>{t('hero.feature')}</strong>
          </span>
          <Arrow size={19} />
        </a>
      </div>
    </section>
  )
}
