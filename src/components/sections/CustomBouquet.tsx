import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { Reveal } from '../ui/Reveal'
import { Photo, WhatsApp } from '../ui/Controls'

const groups = [
  { field: 'flower', options: ['roses', 'tulips', 'mixed'] },
  { field: 'color', options: ['blush', 'white', 'bold'] },
  { field: 'size', options: ['small', 'medium', 'large'] },
  { field: 'wrap', options: ['paper', 'silk', 'box'] },
] as const
export function CustomBouquet() {
  const { t } = useLanguage()
  const [values, setValues] = useState({
    flower: 'roses',
    color: 'blush',
    size: 'medium',
    wrap: 'paper',
  })
  const translated = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, t('custom.choices.' + value)]),
  )
  return (
    <section id="custom" className="section frame" aria-labelledby="custom-heading">
      <Reveal className="custom-panel">
        <div className="custom-image">
          <Photo
            base="/images/workbench"
            sizes="(min-width: 768px) 48vw, 96vw"
            alt={t('gallery.alts.workbench')}
          />
        </div>
        <div className="custom-copy">
          <h2 id="custom-heading">{t('custom.title')}</h2>
          <p className="subtext">{t('custom.intro')}</p>
          <div className="custom-fields">
            {groups.map((group) => (
              <label key={group.field}>
                {t('custom.' + group.field)}
                <span className="select-wrap">
                  <select
                    value={values[group.field]}
                    onChange={(event) =>
                      setValues({ ...values, [group.field]: event.target.value })
                    }
                  >
                    {group.options.map((option) => (
                      <option key={option} value={option}>
                        {t('custom.choices.' + option)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={15} aria-hidden="true" />
                </span>
              </label>
            ))}
          </div>
          <WhatsApp className="btn-dark" message={t('messages.custom', translated)}>
            {t('custom.send')}
          </WhatsApp>
        </div>
      </Reveal>
    </section>
  )
}
