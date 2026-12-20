import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ArrowUp,
  Check,
  Copy,
  Menu,
  Moon,
  Sun,
  X,
  Code2,
  Layers3,
  Cable,
  Wrench,
  Play,
  Github,
  ChevronDown,
} from 'lucide-react'
import { usePreferences } from './usePreferences'
import { links, copy } from './content'
import { track, apiEnabled } from './events'
import Gallery from './Gallery'
import { Modal } from './Modal'
const CvViewer = lazy(() => import('./CvViewer'))
const Demos = lazy(() => import('./Demos'))
const base = import.meta.env.BASE_URL
const sections = ['work', 'services', 'stack', 'about', 'contact']
const ids = ['klasna', 'belavia', 'srez']
const skillsets = [
  'HTML5, CSS3, JavaScript (ES6+)',
  'REST API, JSON Server, Git, GitHub, npm, Parcel',
  'Node.js, Express',
  'React, TypeScript',
]
const serviceIcons = [Code2, Layers3, Cable, Wrench]

function useSections() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const elements = sections.map((id) => document.getElementById(id)!)
    const update = () => {
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3
      const current = elements.filter(
        (el) =>
          el.getBoundingClientRect().top <=
          Math.max(120, window.innerHeight * 0.27),
      )
      setActive(bottom ? 'contact' : (current.pop()?.id ?? ''))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            track('project_view', entry.target.id)
            observer.unobserve(entry.target)
          }
      },
      { threshold: 0.2 },
    )
    ids.forEach((id) => observer.observe(document.getElementById(id)!))
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])
  return active
}

export default function App() {
  const { lang, setLang, dark, toggleTheme } = usePreferences()
  const t = copy[lang]
  const ru = lang === 'ru'
  const [menu, setMenu] = useState(false)
  const [cvOpen, setCvOpen] = useState(false)
  const [demo, setDemo] = useState<number | null>(null)
  const [copied, setCopied] = useState<'copied' | 'manual' | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)
  const active = useSections()
  const cvUrl = base + 'Matsvey_Makushenka_CV' + (ru ? '_RU' : '') + '.pdf'
  useEffect(() => {
    if (!menu) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false)
        menuButton.current?.focus()
      }
    }
    const away = (e: Event) => {
      if (
        e.target instanceof Node &&
        !navigation.current?.contains(e.target) &&
        !menuButton.current?.contains(e.target)
      )
        setMenu(false)
    }
    const close = () => setMenu(false)
    const mq = matchMedia('(min-width: 981px)')
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    document.addEventListener('keydown', key)
    mq.addEventListener('change', close)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
      document.removeEventListener('keydown', key)
      mq.removeEventListener('change', close)
    }
  }, [menu])
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(null), 3200)
    return () => clearTimeout(timer)
  }, [copied])
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied('copied')
      track('email_click')
    } catch {
      const el = document.querySelector('.contact-mail')
      if (el) {
        const r = document.createRange()
        r.selectNodeContents(el)
        window.getSelection()?.removeAllRanges()
        window.getSelection()?.addRange(r)
      }
      setCopied('manual')
    }
  }
  const cv = (
    <a
      className="resume-link"
      href={cvUrl}
      aria-haspopup="dialog"
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return
        e.preventDefault()
        setCvOpen(true)
        track('cv_open')
      }}
    >
      {t.cv}
      <ArrowUpRight />
    </a>
  )
  const telegram = (text: string) => (
    <a
      className="primary"
      href={links.telegram}
      target="_blank"
      rel="noreferrer"
      onClick={() => track('telegram_click')}
    >
      {text}
      <ArrowUpRight />
    </a>
  )
  const github = (href: string, text: string, id = 'site') => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={() => track('github_click', id)}
    >
      <Github />
      {text}
    </a>
  )
  return (
    <>
      <a className="skip-link" href="#top">
        {t.skip}
      </a>
      <header className="site-header">
        <div className="container bar">
          <a className="identity" href="#top">
            <img
              src={base + 'images/matsvey-profile.webp'}
              alt=""
              width="54"
              height="54"
            />
            <span>
              {t.name}
              <small>{t.location}</small>
            </span>
          </a>
          <div className="controls">
            <button
              className="icon-control"
              onClick={() => setLang(ru ? 'en' : 'ru')}
              aria-label={t.language}
            >
              {ru ? 'EN' : 'RU'}
            </button>
            <button
              className="icon-control"
              onClick={toggleTheme}
              aria-pressed={dark}
              aria-label={t.theme}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              ref={menuButton}
              className="icon-control menu-toggle"
              onClick={() => setMenu(!menu)}
              aria-expanded={menu}
              aria-controls="nav"
              aria-label={t.menu}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
          <nav
            ref={navigation}
            id="nav"
            className={menu ? 'nav open' : 'nav'}
            aria-label={t.menu}
          >
            {sections.map((id, i) => (
              <a
                key={id}
                href={'#' + id}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setMenu(false)}
              >
                {t.nav[i]}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="container" id="top" tabIndex={-1}>
        <div className="hero">
          <div className="hero-copy">
            <h1>
              Frontend{ru ? '-' : ' '}
              <br />
              {t.role}
            </h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="availability">{t.status}</div>
            <div className="actions hero-actions">
              {telegram(t.message)}
              {cv}
            </div>
          </div>
          <Gallery lang={lang} dark={dark} />
        </div>
        <section className="section" id="work">
          <h2>{t.work}</h2>
          {t.projects.map((project, i) => (
            <article key={ids[i]} id={ids[i]} className="project">
              <div>
                <p className="kind">{project.kind}</p>
                <h3>{project.title}</h3>
                <div className="actions">
                  <button
                    className="demo-button"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setDemo(i)
                      track('demo_open', ids[i])
                    }}
                  >
                    <Play />
                    {t.demo}
                  </button>
                  {i < 2 &&
                    github(
                      i === 0 ? links.klasna : links.flights,
                      t.source,
                      ids[i],
                    )}
                </div>
              </div>
              <div className="case-body">
                {(['problem', 'solution', 'result'] as const).map((key) => (
                  <p key={key}>
                    <strong>{t[key]}. </strong>
                    {project[key]}
                  </p>
                ))}
                {i === 1 && (
                  <details>
                    <summary>
                      {t.tech}
                      <ChevronDown />
                    </summary>
                    {t.techText.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                    <a
                      href={links.flights + '/tree/main/src/js/index'}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => track('github_click', 'belavia')}
                    >
                      {t.modules}
                      <ArrowUpRight />
                    </a>
                  </details>
                )}
              </div>
            </article>
          ))}
        </section>
        <section className="section" id="services">
          <h2>{t.services}</h2>
          <div className="services">
            {t.offer.map(([title, desc], i) => {
              const Icon = serviceIcons[i]
              return (
                <div key={i}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              )
            })}
          </div>
          {telegram(t.discuss)}
        </section>
        <section className="section split" id="stack">
          <h2>{t.stack}</h2>
          <dl>
            {skillsets.map((skills, i) => (
              <div key={skills}>
                <dt>{t.groups[i]}</dt>
                <dd>{skills}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="section split" id="about">
          <div>
            <h2>{t.about}</h2>
            <p>{t.bio}</p>
            <p>{t.education}</p>
          </div>
          <div className="achievements" id="journey">
            <div>
              <h3>PROD · 2026</h3>
              <p>{t.prod}</p>
              <a
                href={base + 'prod_certificate_win_1st.pdf'}
                target="_blank"
                rel="noreferrer"
              >
                {t.cert}
                <ArrowUpRight />
              </a>
            </div>
            <div>
              <a href={links.hackathon} target="_blank" rel="noreferrer">
                LBSU Hackathon 2026
                <ArrowUpRight />
              </a>
              <p>{t.hack}</p>
            </div>
            <div>
              <a href={links.codewars} target="_blank" rel="noreferrer">
                Codewars · 5 kyu
                <ArrowUpRight />
              </a>
              <p>{t.practice}</p>
            </div>
          </div>
        </section>
        <section className="section split" id="contact">
          <div>
            <h2>{t.contact}</h2>
            <p>{t.contactText}</p>
            <p>{t.prompt}</p>
          </div>
          <div className="contact-actions">
            <div className="actions">
              {telegram(t.message)}
              {cv}
            </div>
            <div className="mail-row">
              <a
                className="contact-mail"
                href={'mailto:' + links.email}
                onClick={() => track('email_click')}
              >
                {links.email}
              </a>
              <button
                className="icon-control"
                onClick={copyAddress}
                aria-label={t.copy}
                title={t.copy}
              >
                {copied === 'copied' ? <Check /> : <Copy />}
              </button>
            </div>
            <span role="status">{copied ? t[copied] : ''}</span>
            <div className="actions">
              {github(links.github, 'GitHub')}
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="container">
        <span>
          © {new Date().getFullYear()} {t.name}
        </span>
        {apiEnabled && (
          <details>
            <summary>{t.stats}</summary>
            <p>{t.privacy}</p>
          </details>
        )}
        <a href="#top">
          {t.top}
          <ArrowUp />
        </a>
      </footer>
      {cvOpen && (
        <Suspense
          fallback={
            <div className="loading" role="status">
              {ru ? 'Загрузка резюме…' : 'Loading résumé…'}
            </div>
          }
        >
          <CvViewer lang={lang} url={cvUrl} onClose={() => setCvOpen(false)} />
        </Suspense>
      )}
      {demo !== null && (
        <Modal
          title={t.projects[demo].title}
          close={t.close}
          onClose={() => setDemo(null)}
        >
          <Suspense
            fallback={<p role="status">{ru ? 'Загрузка…' : 'Loading…'}</p>}
          >
            <Demos lang={lang} index={demo} />
          </Suspense>
        </Modal>
      )}
    </>
  )
}
