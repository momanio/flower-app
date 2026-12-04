import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { cn } from '../../lib/cn'
import { useLanguage } from '../../hooks/useLanguage'
import { buildWhatsAppLink } from '../../lib/whatsapp'

export function Arrow({ size = 17 }: { size?: number }) {
  return <ArrowRight size={size} strokeWidth={1.5} aria-hidden="true" className="arrow" />
}
export function WhatsApp({
  message,
  children,
  className,
  label,
}: {
  message?: string
  children?: ReactNode
  className?: string
  label?: string
}) {
  const { t } = useLanguage()
  return (
    <a
      className={cn('btn', className)}
      aria-label={label}
      href={buildWhatsAppLink(message ?? t('messages.hello'))}
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp size={19} aria-hidden="true" />
      {children}
    </a>
  )
}
export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage()
  return (
    <div className="language-switch" dir="ltr" role="group" aria-label={t('common.language')}>
      {(['ar', 'en'] as const).map((value) => (
        <button
          type="button"
          key={value}
          lang={value}
          aria-label={t('common.languageNames.' + value)}
          aria-pressed={language === value}
          onClick={() => setLanguage(value)}
        >
          {t('common.' + value)}
        </button>
      ))}
    </div>
  )
}
export function Photo({
  base,
  alt,
  sizes,
  className,
}: {
  base: string
  alt: string
  sizes: string
  className?: string
}) {
  return (
    <img
      src={base + '-medium.webp'}
      srcSet={`${base}-small.webp 224w, ${base}-medium.webp 560w, ${base}.webp 1152w`}
      sizes={sizes}
      alt={alt}
      className={className}
      width="1024"
      height="1024"
      loading="lazy"
      decoding="async"
    />
  )
}
