import { Clock3, ExternalLink, MapPin, Plus } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { site } from '../../config/site'
import { faq } from '../../data/faq'
import { WhatsApp } from '../ui/Controls'

export function Visit() {
  const { t, language } = useLanguage()
  const address = t(site.addressKey)
  const mapQuery = encodeURIComponent(address)
  return (
    <>
      <section id="delivery" className="section frame delivery" aria-labelledby="delivery-title">
        <div className="delivery-lead">
          <h2 id="delivery-title">{t('delivery.title')}</h2>
          <p className="subtext">{t('delivery.intro')}</p>
          <WhatsApp className="btn-outline" message={t('messages.area')}>
            {t('delivery.check')}
          </WhatsApp>
        </div>
        <div className="delivery-detail">
          <MapPin size={25} strokeWidth={1.4} />
          <h3>{t('delivery.areas')}</h3>
          <ul>
            {site.cities.map((city) => (
              <li key={city}>{t('delivery.cities.' + city)}</li>
            ))}
          </ul>
        </div>
        <div className="delivery-detail">
          <Clock3 size={25} strokeWidth={1.4} />
          <h3>{t('delivery.hours')}</h3>
          <dl>
            {site.workingHours.map((row) => (
              <div key={row.daysKey}>
                <dt>{t(row.daysKey)}</dt>
                <dd>
                  <bdi dir="ltr">{t('delivery.time', { start: row.open, end: row.close })}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section id="faq" className="faq section" aria-labelledby="faq-title">
        <div className="frame faq-inner">
          <h2 id="faq-title">{t('faq.title')}</h2>
          <div className="questions">
            {faq.map(({ id }) => (
              <details key={id} name="questions">
                <summary>
                  {t('faq.entries.' + id + '.q')}
                  <Plus size={19} aria-hidden="true" />
                </summary>
                <p>{t('faq.entries.' + id + '.a')}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="final-banner" aria-labelledby="final-title">
        <div className="frame final-inner">
          <div>
            <h2 id="final-title">{t('final.title')}</h2>
            <p>{t('final.body')}</p>
          </div>
          <WhatsApp className="btn-blush">{t('final.cta')}</WhatsApp>
        </div>
      </section>
      <section className="frame studio-map" aria-labelledby="map-title">
        <div className="section-head">
          <div>
            <h2 id="map-title">{t('delivery.address')}</h2>
            <p className="subtext">{address}</p>
          </div>
          <a
            className="text-link"
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            target="_blank"
            rel="noreferrer"
          >
            {t('delivery.openMap')}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
        <iframe
          title={address}
          src={`https://www.google.com/maps?q=${mapQuery}&hl=${language}&z=14&output=embed`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </section>
    </>
  )
}
