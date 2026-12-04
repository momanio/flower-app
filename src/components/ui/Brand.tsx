import { useLanguage } from '../../hooks/useLanguage'

export function Stem({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 54 62"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M26 34c-9-1-18-9-17-21 6 1 14 4 19 13 3-9 9-15 18-17 0 13-8 24-20 25Z" />
      <path d="M15 15c0-5 2-9 4-12 5 2 10 7 12 14m-9 1c1-6 4-12 9-16 4 3 6 7 7 11M26 34c-2 8-2 16 0 26m-1-11c-9-1-16-8-18-15 8 1 14 5 18 15Zm0-5c4-9 12-15 20-16-2 9-9 15-20 17Z" />
    </svg>
  )
}
export function Brand() {
  const { t } = useLanguage()
  return (
    <a href="#home" className="brand">
      <Stem />
      <span className="brand-type">
        <strong lang="ar">{t('brand.wordmark')}</strong>
        <small lang="en">{t('brand.signature')}</small>
      </span>
      <span className="sr-only">{t('nav.home')}</span>
    </a>
  )
}
