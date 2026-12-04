import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { Star } from 'lucide-react'
import { useMotionPreference } from '../../hooks/useMotionPreference'
import { testimonials } from '../../data/testimonials'
import { useLanguage } from '../../hooks/useLanguage'
import { Arrow } from '../ui/Controls'

export function Testimonials() {
  const { t, direction } = useLanguage()
  const reduced = useMotionPreference()
  const [viewport, api] = useEmblaCarousel({ loop: true, direction, duration: reduced ? 0 : 25 })
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    if (!api) return
    const sync = () => setCurrent(api.selectedScrollSnap())
    api.on('select', sync).on('reInit', sync)
    return () => {
      api.off('select', sync).off('reInit', sync)
    }
  }, [api])
  return (
    <section className="reviews section" aria-labelledby="review-heading">
      <div className="frame">
        <h2 id="review-heading">{t('reviews.title')}</h2>
        <div className="review-viewport" ref={viewport}>
          <div className="review-track">
            {testimonials.map(({ id }, i) => (
              <figure key={id} className="review-slide" aria-hidden={current !== i}>
                <div className="stars" role="img" aria-label={t('common.stars')}>
                  {Array.from({ length: 5 }, (_, n) => (
                    <Star key={n} fill="currentColor" size={15} aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="quote">{t('reviews.entries.' + id + '.quote')}</blockquote>
                <figcaption>
                  {t('reviews.entries.' + id + '.name')}
                  <span> · </span>
                  {t('reviews.entries.' + id + '.city')}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="review-controls">
          <button
            className="icon-btn previous"
            onClick={() => api?.scrollPrev(!!reduced)}
            aria-label={t('common.previous')}
          >
            <Arrow />
          </button>
          <span dir="ltr" aria-live="polite">
            {current + 1} / {testimonials.length}
          </span>
          <button
            className="icon-btn"
            onClick={() => api?.scrollNext(!!reduced)}
            aria-label={t('common.next')}
          >
            <Arrow />
          </button>
        </div>
        <small>{t('reviews.sample')}</small>
      </div>
    </section>
  )
}
