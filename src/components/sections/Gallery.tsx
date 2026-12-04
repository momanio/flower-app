import { useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { gallery } from '../../data/gallery'
import { useLanguage } from '../../hooks/useLanguage'
import { Arrow, Photo } from '../ui/Controls'
import { Modal } from '../ui/Modal'

export function Gallery() {
  const { t, direction } = useLanguage()
  const [index, setIndex] = useState<number | null>(null)
  const selected = index !== null ? gallery[index] : null
  const advance = (amount: number) =>
    setIndex((current) => ((current ?? 0) + amount + gallery.length) % gallery.length)
  return (
    <section id="gallery" className="frame gallery section" aria-labelledby="gallery-title">
      <div className="section-head">
        <div>
          <h2 id="gallery-title">{t('gallery.title')}</h2>
          <p className="subtext">{t('gallery.intro')}</p>
        </div>
      </div>
      <div className="gallery-grid">
        {gallery.map((item, i) => (
          <button
            key={item.image}
            onClick={() => setIndex(i)}
            aria-label={t('common.openImage') + ' — ' + t(item.altKey)}
          >
            <Photo base={item.image} alt={t(item.altKey)} sizes="(max-width:600px) 48vw, 36vw" />
            <span>
              <Maximize2 size={17} />
            </span>
          </button>
        ))}
      </div>
      {selected && index !== null && (
        <Modal
          className="lightbox"
          labelId="photo-title"
          onClose={() => setIndex(null)}
          onKey={(key) => {
            if (key === 'ArrowRight') advance(direction === 'rtl' ? -1 : 1)
            if (key === 'ArrowLeft') advance(direction === 'rtl' ? 1 : -1)
          }}
        >
          <div className="lightbox-bar">
            <span>{t('gallery.counter', { current: index + 1, total: gallery.length })}</span>
            <button
              className="icon-btn"
              aria-label={t('common.close')}
              onClick={() => setIndex(null)}
            >
              <X />
            </button>
          </div>
          <img src={selected.image + '.webp'} alt={t(selected.altKey)} width={1024} height={1024} />
          <div className="lightbox-bar">
            <button
              className="icon-btn previous"
              aria-label={t('common.previous')}
              onClick={() => advance(-1)}
            >
              <Arrow />
            </button>
            <p id="photo-title">{t(selected.altKey)}</p>
            <button className="icon-btn" aria-label={t('common.next')} onClick={() => advance(1)}>
              <Arrow />
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
