import { Flower2, Gift, HandHeart, Truck } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'

const values = [
  { id: 'fresh', icon: Flower2 },
  { id: 'hand', icon: HandHeart },
  { id: 'wrap', icon: Gift },
  { id: 'delivery', icon: Truck },
]
export function Studio() {
  const { t } = useLanguage()
  return (
    <>
      <section id="studio" className="studio section" aria-labelledby="studio-title">
        <div className="frame">
          <h2 id="studio-title">{t('why.title')}</h2>
          <div className="value-grid">
            {values.map(({ id, icon: Icon }) => (
              <div key={id}>
                <Icon size={30} strokeWidth={1.25} aria-hidden="true" />
                <h3>{t('why.' + id + '.title')}</h3>
                <p>{t('why.' + id + '.body')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section frame steps" aria-labelledby="steps-title">
        <h2 id="steps-title">{t('steps.title')}</h2>
        <ol className="steps-grid">
          {['choose', 'send', 'confirm', 'deliver'].map((id, i) => (
            <li key={id}>
              <span className="step-number" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{t('steps.' + id + '.title')}</h3>
              <p>{t('steps.' + id + '.body')}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
