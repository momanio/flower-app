import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { Brand } from '../ui/Brand'
import { LanguageSwitch } from '../ui/Controls'
import { site } from '../../config/site'
import { buildWhatsAppLink } from '../../lib/whatsapp'
import { useLanguage } from '../../hooks/useLanguage'

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer id="contact" className="frame footer">
      <div className="footer-grid">
        <div>
          <Brand />
          <p>{t(site.addressKey)}</p>
        </div>
        <div>
          <h3>{t('footer.links')}</h3>
          <nav aria-label={t('footer.links')}>
            {['bouquets', 'custom', 'gallery', 'faq'].map((id) => (
              <a key={id} href={'#' + id}>
                {t('nav.' + id)}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <h3>{t('footer.contact')}</h3>
          <a
            href={buildWhatsAppLink(t('messages.hello'))}
            target="_blank"
            rel="noreferrer"
            className="phone"
            dir="ltr"
          >
            +{site.whatsappNumber}
          </a>
          <div className="socials">
            <a
              href={site.social.instagram}
              className="icon-btn"
              target="_blank"
              rel="noreferrer"
              aria-label={t('common.instagram')}
            >
              <FaInstagram />
            </a>
            <a
              href={buildWhatsAppLink(t('messages.hello'))}
              className="icon-btn"
              target="_blank"
              rel="noreferrer"
              aria-label={t('common.whatsapp')}
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-base">
        <small>
          {t('footer.rights', { year: new Date().getFullYear(), shop: t(site.shopNameKey) })}
        </small>
        <LanguageSwitch />
      </div>
    </footer>
  )
}
