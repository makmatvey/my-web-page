import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { usePreferences } from './usePreferences'
import { copy } from './content'
import {
  ArrowUpRight,
  Github,
  Mail,
  Linkedin,
  Menu,
  Moon,
  Sun,
  X,
  Code2,
  Terminal,
  Layers3,
  Globe2,
  Sparkles,
} from 'lucide-react'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
const tech = [
  {
    title: 'frontend',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Tailwind CSS',
      'React',
      'Vite',
      'React Router',
    ],
  },
  {
    title: 'backend',
    items: ['Node.js', 'Express', 'TypeScript', 'SQLite3', 'JSON Server'],
  },
  { title: 'languages', items: ['JavaScript', 'C++', 'Bash'] },
  { title: 'tools', items: ['Git & GitHub', 'Vercel', 'Vite', 'npm', 'Bash'] },
]
function App() {
  const { lang, setLang, dark, toggleTheme, motion, toggleMotion } =
    usePreferences()
  const [menu, setMenu] = useState(false)
  const [screen, setScreen] = useState(0)
  const [activeSection, setActiveSection] = useState('about')
  const t = copy[lang]
  const screens = [
    { key: 'student', label: t.student, height: 944 },
    { key: 'teacher', label: t.teacher, height: 945 },
    { key: 'login', label: t.login, height: 943 },
  ]
  const spotlight = useRef<HTMLDivElement>(null)
  const shell = useRef<HTMLDivElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const root = shell.current
    if (!root || !motion) return
    const elements = Array.from(
      root.querySelectorAll<HTMLElement>(
        '.sidebar-controls, .hero-copy > *, .nav > a, .resume-link, ' +
          '.sidebar-bottom > *, .section-heading, .about-layout > h2, ' +
          '.lead-copy, .fact, .section-title-row, .project-card > *, ' +
          '.secondary-project > *, .stack-card, .stack-note, ' +
          '.journey-section > h2, .journey-column > *, .community-strip, ' +
          '.contact-layout > div > *, .contact-mail, .social-row, .footer',
      ),
    )
    const reveal = (element: HTMLElement, delay = 0) => {
      element.style.setProperty('--reveal-delay', `${delay}ms`)
      element.dataset.motion = 'visible'
      observer.unobserve(element)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) =>
            reveal(entry.target as HTMLElement, Math.min(index * 65, 260)),
          )
      },
      { threshold: 0, rootMargin: '0px 0px -24px 0px' },
    )
    elements.forEach((element) => {
      element.dataset.motion = 'pending'
      observer.observe(element)
    })
    // Keyboard navigation should never wait for an entrance animation.
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return
      const element = event.target.closest<HTMLElement>('[data-motion]')
      if (element && event.target.matches(':focus-visible')) reveal(element)
    }
    root.addEventListener('focusin', onFocus)
    return () => {
      observer.disconnect()
      root.removeEventListener('focusin', onFocus)
      elements.forEach((element) => {
        delete element.dataset.motion
        element.style.removeProperty('--reveal-delay')
      })
    }
  }, [motion])
  useEffect(() => {
    if (!menu) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(false)
        menuButton.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navigation.current?.contains(event.target) &&
        !menuButton.current?.contains(event.target)
      )
        setMenu(false)
    }
    const desktop = window.matchMedia('(min-width: 681px)')
    const onResize = () => {
      if (desktop.matches) setMenu(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [menu])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-15% 0px -55% 0px' },
    )
    document
      .querySelectorAll('main > section[id]')
      .forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  const labels = ['about', 'work', 'stack', 'journey', 'contact']
  const techTitles = [t.frontend, t.backend, t.languages, t.tools]
  useEffect(() => {
    const glow = spotlight.current
    const media = window.matchMedia('(pointer: fine)')
    if (!glow || !motion) return
    let frame = 0
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let lastTime = 0
    const follow = (time: number) => {
      const amount = 1 - Math.exp(-Math.min(time - lastTime, 64) / 100)
      lastTime = time
      x += (targetX - x) * amount
      y += (targetY - y) * amount
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (Math.hypot(targetX - x, targetY - y) > 0.1) {
        frame = requestAnimationFrame(follow)
      } else {
        frame = 0
      }
    }
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType === 'touch') return
      targetX = event.clientX
      targetY = event.clientY
      if (!glow.dataset.visible) {
        x = targetX
        y = targetY
        glow.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
      glow.dataset.visible = 'true'
      if (!frame) {
        lastTime = performance.now()
        frame = requestAnimationFrame(follow)
      }
    }
    const hide = () => {
      cancelAnimationFrame(frame)
      frame = 0
      delete glow.dataset.visible
    }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    media.addEventListener('change', hide)
    return () => {
      delete glow.dataset.visible
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      media.removeEventListener('change', hide)
    }
  }, [motion])
  return (
    <div className="site-shell" ref={shell}>
      <div ref={spotlight} className="cursor-glow" aria-hidden="true" />
      <a className="skip-link" href="#top">
        {t.skip}
      </a>
      <header className="sidebar">
        <div className="sidebar-top">
          <div className="sidebar-controls">
            <a className="home-mark" href="#page-start" aria-label={t.home}>
              mm<span>.</span>
            </a>
            <div className="top-actions">
              <button
                className="icon-control motion-control"
                onClick={toggleMotion}
                aria-pressed={motion}
                aria-label={lang === 'ru' ? 'Анимации' : 'Animations'}
                title={
                  lang === 'ru'
                    ? 'Включить / выключить анимации'
                    : 'Toggle animations'
                }
              >
                <Sparkles size={18} />
              </button>
              <button
                className="text-control"
                aria-label={t.language}
                onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
              >
                {lang === 'en' ? 'RU' : 'EN'}
              </button>
              <button
                className="icon-control"
                onClick={toggleTheme}
                aria-label={t.theme}
                aria-pressed={dark}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                className="menu-toggle"
                ref={menuButton}
                onClick={() => setMenu(!menu)}
                aria-label={t.menu}
                aria-expanded={menu}
                aria-controls="main-navigation"
              >
                {menu ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
          <div className="hero-copy" id="page-start">
            <h1>
              <a href="#page-start">
                Matsvey
                <br />
                Makushenka<span className="name-period">.</span>
              </a>
            </h1>
            <p className="hero-role">
              {lang === 'ru' ? 'Frontend-разработчик' : 'Frontend Developer'}
            </p>
            <p className="hero-intro">{t.headline}</p>
            <p className="sidebar-stack">
              React <span>/</span> TypeScript <span>/</span> JavaScript
            </p>
          </div>
          <nav
            id="main-navigation"
            aria-label={t.navigation}
            ref={navigation}
            className={menu ? 'nav nav-open' : 'nav'}
          >
            {t.nav.map((item, i) => (
              <a
                key={labels[i]}
                href={'#' + labels[i]}
                aria-current={
                  activeSection === labels[i] ? 'location' : undefined
                }
                onClick={() => setMenu(false)}
              >
                <span className="nav-line" aria-hidden="true" />
                {item}
              </a>
            ))}
          </nav>
          <a
            className="resume-link"
            href={asset('Matsvey_Makushenka_CV.pdf')}
            target="_blank"
            rel="noreferrer"
          >
            CV <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="sidebar-bottom">
          <div className="availability">
            <span className="status-dot" />
            {lang === 'ru' ? 'Открыт к стажировкам' : 'Open to internships'}
          </div>
          <div className="profile-footer">
            <img
              src={asset('images/matsvey-profile.jpg')}
              width="48"
              height="48"
              alt="Matsvey Makushenka"
            />
            <div>
              <span>{t.based}</span>
              <div className="sidebar-socials">
                <a
                  href="https://github.com/makmatvey"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/matsvey-makushenka-a296b0385"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a href="mailto:matvey.myown@gmail.com" aria-label={t.email}>
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main id="top" tabIndex={-1}>
        <section id="about" className="section section-wrap about-section">
          <div className="section-heading">
            <span className="eyebrow">{t.aboutEyebrow}</span>
            <span className="section-rule" />
          </div>
          <div className="about-layout">
            <h2>
              {t.aboutTitle.split('\n').map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </h2>
            <div className="about-content">
              <p className="lead-copy">{t.aboutText}</p>
              <div className="facts-grid">
                {[
                  [t.fact1, t.fact1v],
                  [t.fact2, t.fact2v],
                  [t.fact3, t.fact3v],
                  [t.fact4, t.fact4v],
                ].map(([k, v]) => (
                  <div className="fact" key={k}>
                    <span>{k}</span>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section section-wrap work-section">
          <div className="section-heading">
            <span className="eyebrow">{t.workEyebrow}</span>
            <span className="section-rule" />
          </div>
          <div className="section-title-row">
            <h2>{t.workTitle}</h2>
            <p>{t.workDesc}</p>
          </div>
          <article className="project-card">
            <div className="project-topline">
              <span className="project-number mono">{t.caseStudy}</span>
              <span className="project-featured">{t.featured}</span>
            </div>
            <div className="project-heading">
              <div>
                <h3>
                  Klasna<span className="accent-dot">.</span>
                </h3>
                <p>{t.platform} / 2026</p>
              </div>
              <a
                className="round-link"
                href="https://github.com/makmatvey/edtech-frontend"
                target="_blank"
                rel="noreferrer"
                aria-label={`Klasna — ${t.source} (GitHub)`}
              >
                <ArrowUpRight />
              </a>
            </div>
            <div className="project-tags">
              <span>React</span>
              <span>TypeScript</span>
              <span>Vite</span>
              <span>React Router</span>
              <span>SQLite3</span>
            </div>
            <div
              className="preview-toolbar"
              role="group"
              aria-label={t.preview}
            >
              {screens.map((item, index) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={screen === index}
                  aria-controls="project-preview"
                  onClick={() => setScreen(index)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="project-image-main" id="project-preview">
              <img
                key={`${screen}-${dark}`}
                src={asset(
                  `images/klasna-${screens[screen].key}-${dark ? 'dark' : 'light'}.png`,
                )}
                alt={`Klasna — ${screens[screen].label}`}
                loading="lazy"
                decoding="async"
                width="1919"
                height={screens[screen].height}
              />
              <div className="image-caption">
                <span>{screens[screen].label}</span>
                <span>{t.previewNote}</span>
              </div>
            </div>
            <div className="project-details">
              {[
                [t.problem, t.problemText],
                [t.contribution, t.contributionText],
                [t.delivery, t.deliveryText],
              ].map(([title, text]) => (
                <div key={title}>
                  <h4 className="detail-label">{title}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <div className="project-meta-row">
              <span>{t.team}</span>
              <span>{t.status}</span>
              <a
                href="https://github.com/makmatvey/edtech-frontend"
                target="_blank"
                rel="noreferrer"
              >
                {t.source} <ArrowUpRight size={14} />
              </a>
            </div>
            <details className="engineering-details">
              <summary>{t.engineering}</summary>
              <p className="architecture">{t.architecture}</p>
              <p>{t.evidence}</p>
            </details>
          </article>
          <article className="secondary-project">
            <div>
              <p className="detail-label">{t.belaviaType}</p>
              <h3>{t.moreWork}</h3>
            </div>
            <div>
              <p>{t.belaviaText}</p>
              <p className="project-note">{t.belaviaNote}</p>
              <div className="project-links">
                <a
                  className="button button-quiet"
                  href="https://github.com/makmatvey/ITStepFinalProject"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.source}
                  <Github size={16} />
                </a>
                <a
                  className="button button-quiet"
                  href="https://it-step-final-project.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.demo}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </article>
        </section>

        <section id="stack" className="section section-wrap stack-section">
          <div className="section-heading">
            <span className="eyebrow">{t.stackEyebrow}</span>
            <span className="section-rule" />
          </div>
          <div className="section-title-row">
            <h2>{t.stackTitle}</h2>
            <p>{t.stackDesc}</p>
          </div>
          <div className="stack-grid">
            {tech.map((group, i) => (
              <div className="stack-card" key={group.title}>
                <div className="stack-card-top">
                  {i === 0 ? (
                    <Code2 />
                  ) : i === 1 ? (
                    <Layers3 />
                  ) : i === 2 ? (
                    <Terminal />
                  ) : (
                    <Globe2 />
                  )}
                </div>
                <h3>{techTitles[i]}</h3>
                <div className="tech-list">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="stack-note">{t.stackNote}</p>
        </section>

        <section id="journey" className="section section-wrap journey-section">
          <div className="section-heading">
            <span className="eyebrow">{t.journeyEyebrow}</span>
            <span className="section-rule" />
          </div>
          <h2>{t.journeyTitle}</h2>
          <div className="journey-grid">
            <div className="journey-column">
              <span className="detail-label">{t.education}</span>
              <div className="timeline-item">
                <span className="timeline-year">2028</span>
                <div>
                  <h3>{t.school}</h3>
                  <p>{t.schoolDesc}</p>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-year">{t.now}</span>
                <div>
                  <h3>{t.itstep}</h3>
                  <p>{t.itstepDesc}</p>
                </div>
              </div>
            </div>
            <div className="journey-column">
              <span className="detail-label">{t.events}</span>
              <div className="timeline-item">
                <span className="timeline-year">2026</span>
                <div>
                  <h3>{t.lbsu}</h3>
                  <p>{t.lbsuDesc}</p>
                  <a
                    className="inline-link"
                    href="https://www.lbsuhack.by/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.lbsuLink} <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-year">2027</span>
                <div>
                  <h3>{t.prod}</h3>
                  <p>{t.prodDesc}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="community-strip">
            <div>
              <span className="detail-label">{t.community}</span>
              <p>{t.communityDesc}</p>
            </div>
            <a
              href="https://www.codewars.com/users/makmatvey"
              target="_blank"
              rel="noreferrer"
            >
              CODEWARS · 6 KYU <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        <section id="contact" className="section section-wrap contact-section">
          <div className="section-heading">
            <span className="eyebrow">{t.contactEyebrow}</span>
            <span className="section-rule" />
          </div>
          <div className="contact-layout">
            <div>
              <h2>
                {t.contactTitle.split('\n').map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </h2>
              <p>{t.contactDesc}</p>
            </div>
            <a className="contact-mail" href="mailto:matvey.myown@gmail.com">
              <span>{t.email}</span>
              <strong>matvey.myown@gmail.com</strong>
              <ArrowUpRight />
            </a>
          </div>
          <div className="social-row">
            <span className="detail-label">{t.socials}</span>
            <div>
              <a
                href="https://github.com/makmatvey"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href="https://www.linkedin.com/in/matsvey-makushenka-a296b0385"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} />
              </a>
              <a
                href="https://t.me/iqqmaxxingg"
                target="_blank"
                rel="noreferrer"
              >
                Telegram <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>
        <footer className="footer">
          <p>
            {t.footer}{' '}
            {lang === 'ru'
              ? 'Собрано на React и TypeScript.'
              : 'Built with React and TypeScript.'}
          </p>
          <a href="#page-start">
            {t.top} <ArrowUpRight size={14} />
          </a>
        </footer>
      </main>
    </div>
  )
}
export default App
