import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useMotionPreference } from '../../hooks/useMotionPreference'
import { categories } from '../../data/categories'
import { byProductId } from '../../data/products'
import { useLanguage } from '../../hooks/useLanguage'
import type { OccasionId } from '../../types'
import { Arrow, Photo } from '../ui/Controls'

export function Occasions({ select }: { select: (id: OccasionId | null) => void }) {
  const { t, direction } = useLanguage()
  const rail = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const reduced = useMotionPreference()

  useEffect(() => {
    const strip = rail.current
    if (!strip || !playing || reduced) return
    const sign = direction === 'rtl' ? -1 : 1
    const distance = strip.scrollWidth - strip.clientWidth
    const offset = Math.abs(strip.scrollLeft)
    const initial = offset >= distance - 2 ? 0 : offset
    const start = performance.now()
    let frame = 0
    function advance(now: number) {
      if (!strip) return
      const position = initial + (now - start) * 0.045
      strip.scrollLeft = sign * Math.min(position, distance)
      if (position < distance && strip.scrollWidth > strip.clientWidth) {
        frame = requestAnimationFrame(advance)
      } else {
        setPlaying(false)
      }
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [playing, reduced, direction])
  return (
    <section id="occasions" className="frame occasions" aria-labelledby="occasions-heading">
      <div className="section-head">
        <div>
          <h2 id="occasions-heading">{t('occasions.title')}</h2>
          <p className="subtext">{t('occasions.intro')}</p>
        </div>
        <a className="text-link" href="#bouquets" onClick={() => select(null)}>
          {t('occasions.all')}
          <Arrow />
        </a>
      </div>
      <div
        className="occasion-list"
        id="occasion-strip"
        ref={rail}
        data-playing={playing && !reduced}
        onPointerDown={() => setPlaying(false)}
        onWheel={() => setPlaying(false)}
        onFocus={() => setPlaying(false)}
      >
        {categories.map((category) => (
          <a
            key={category.id}
            href="#bouquets"
            className="occasion"
            onClick={() => select(category.id)}
          >
            <div className="occasion-image">
              <Photo
                base={byProductId.get(category.cover)!.image}
                alt=""
                sizes="(max-width: 640px) 115px, 170px"
              />
            </div>
            <span>{t('occasions.' + category.id)}</span>
          </a>
        ))}
      </div>
      {!reduced && (
        <button
          className="marquee-control"
          aria-controls="occasion-strip"
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {t(playing ? 'common.pauseOccasions' : 'common.playOccasions')}
        </button>
      )}
    </section>
  )
}
