import { useState } from 'react'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { copy, links } from './content'
import { track } from './events'
import { Modal } from './Modal'
import type { Language } from './usePreferences'

export default function Gallery({
  lang,
  dark,
}: {
  lang: Language
  dark: boolean
}) {
  const t = copy[lang]
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const base =
    import.meta.env.BASE_URL +
    'images/klasna-' +
    ['student', 'teacher', 'login'][index] +
    '-' +
    (dark ? 'dark' : 'light')
  const tabs = (
    <div className="tabs" role="group" aria-label={t.screens}>
      {t.tabs.map((label, i) => (
        <button key={i} aria-pressed={index === i} onClick={() => setIndex(i)}>
          {label}
        </button>
      ))}
    </div>
  )
  return (
    <section aria-labelledby="featured-title" className="gallery">
      <div className="heading">
        <h2 id="featured-title">Klasna · {t.featured}</h2>
        <a
          href={links.klasna}
          onClick={() => track('github_click', 'klasna')}
          target="_blank"
          rel="noreferrer"
        >
          {t.code}
          <ArrowUpRight />
        </a>
      </div>
      <p>{t.projectIntro}</p>
      <div className="row">
        {tabs}
        <button className="expand" onClick={() => setOpen(true)}>
          {t.expand}
          <Maximize2 />
        </button>
      </div>
      <button
        className="screen"
        aria-label={t.expand + ' · ' + t.tabs[index]}
        onClick={() => setOpen(true)}
      >
        <img
          key={base}
          src={base + '.webp'}
          alt={t.captions[index]}
          width="1100"
          height="542"
        />
      </button>
      <p className="caption" aria-live="polite">
        {t.captions[index]}
      </p>
      {open && (
        <Modal
          title={t.screens}
          close={t.close}
          onClose={() => setOpen(false)}
          wide
        >
          {tabs}
          <div className="full-screen" tabIndex={0}>
            <img src={base + '.png'} alt={t.captions[index]} />
          </div>
          <p className="caption">{t.captions[index]}</p>
        </Modal>
      )}
    </section>
  )
}
