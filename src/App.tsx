import { useEffect, useRef, useState } from 'react'
import { usePreferences } from './usePreferences'
import { copy } from './content'
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Menu,
  Moon,
  Sun,
  X,
  Code2,
  Terminal,
  Layers3,
  Globe2,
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
const screenshots = [
  {
    src: 'images/klasna-teacher-dark.png',
    label: 'teacher',
    width: 1919,
    height: 945,
  },
  {
    src: 'images/klasna-login-light.png',
    label: 'login',
    width: 1919,
    height: 943,
  },
]
function App() {
  const { lang, setLang, dark, toggleTheme } = usePreferences()
  const [menu, setMenu] = useState(false)
  const t = copy[lang]
  const menuButton = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)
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
  const labels = ['about', 'work', 'stack', 'journey', 'contact']
  const techTitles = [t.frontend, t.backend, t.languages, t.tools]
  return (
    <div className="site-shell">
      <a className="skip-link" href="#top">
        {t.skip}
      </a>
      <header className="topbar">
        <a
          className="wordmark"
          href="#top"
          aria-label={t.home}
          onClick={() => setMenu(false)}
        >
          <span className="mark">
            M<span>.</span>
          </span>
          <span className="wordmark-name">
            MATSV<span>EY</span>
          </span>
        </a>
        <nav
          id="main-navigation"
          aria-label={t.navigation}
          ref={navigation}
          className={`nav ${menu ? 'nav-open' : ''}`}
        >
          {t.nav.map((item, i) => (
            <a key={item} href={`#${labels[i]}`} onClick={() => setMenu(false)}>
              {item}
            </a>
          ))}
        </nav>
        <div className="top-actions">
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
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="menu-toggle"
            ref={menuButton}
            onClick={() => setMenu(!menu)}
            aria-label={t.menu}
            aria-expanded={menu}
            aria-controls="main-navigation"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="top" tabIndex={-1}>
        <section className="hero section-wrap">
          <div className="hero-grid-mark" aria-hidden="true" />
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              {t.available}
            </div>
            <h1>
              Matsvey
              <br />
              <span>Makushenka</span>
              <i className="accent-dot">.</i>
            </h1>
            <div className="hero-role">
              {t.role}
              <span className="role-line" />
            </div>
            <p className="hero-intro">{t.intro}</p>
            <p className="hero-subintro">{t.subintro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                {t.explore}
                <ArrowDownRight size={17} />
              </a>
              <a
                className="button button-quiet"
                href="mailto:matvey.myown@gmail.com"
              >
                {t.contact}
                <ArrowUpRight size={16} />
              </a>
              <a
                className="button button-quiet"
                href={asset('Matsvey_Makushenka_CV.pdf')}
                target="_blank"
                rel="noreferrer"
              >
                CV <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="hero-side">
            <div className="profile-card">
              <div className="orbit-top">
                <span>MM / 2026</span>
                <span>01—05</span>
              </div>
              <div className="profile-photo">
                <img
                  src={asset('images/matsvey-profile.jpg')}
                  width="720"
                  height="960"
                  fetchPriority="high"
                  alt="Matsvey Makushenka"
                />
                <span className="profile-photo-label">
                  FULL-STACK DEVELOPER
                </span>
              </div>
              <div className="orbit-bottom">
                <span>BUILDING FOR THE WEB</span>
                <span>53°54′N 27°34′E</span>
              </div>
            </div>
            <div className="hero-meta">
              <span>{t.based}</span>
              <span className="mono">{new Date().getFullYear()} ©</span>
            </div>
          </div>
          <div className="hero-index mono">
            {t.scroll} <ArrowDownRight size={14} />
          </div>
        </section>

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
              <span className="project-number mono">01 / {t.caseStudy}</span>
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
            <div className="project-image-main">
              <img
                src={asset('images/klasna-student-light.png')}
                alt={`Klasna — ${t.student}`}
                loading="lazy"
                decoding="async"
                width="1919"
                height="944"
              />
              <div className="image-caption">
                <span>01 — {t.studentWorkspace}</span>
                <span>{t.lightTheme}</span>
              </div>
            </div>
            <div className="project-details project-details-compact">
              <div>
                <span className="detail-label">{t.overview}</span>
                <p>{t.summary}</p>
              </div>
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
            <div className="screens-label">
              <span>{t.screens}</span>
              <span className="mono">02 {t.views}</span>
            </div>
            <div className="screens-grid">
              {screenshots.map((s, i) => (
                <figure className="screen-shot" key={s.src}>
                  <img
                    src={asset(s.src)}
                    alt={`Klasna — ${s.label === 'teacher' ? t.teacher : t.login}`}
                    loading="lazy"
                    decoding="async"
                    width={s.width}
                    height={s.height}
                  />
                  <figcaption>
                    <span>
                      0{i + 2} / {s.label === 'teacher' ? t.teacher : t.login}
                    </span>
                    <ArrowUpRight size={14} />
                  </figcaption>
                </figure>
              ))}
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
                  <span className="mono">0{i + 1}</span>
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
      </main>
      <footer className="footer section-wrap">
        <a className="wordmark" href="#top">
          <span className="mark">
            M<span>.</span>
          </span>
          <span className="wordmark-name">
            MATSV<span>EY</span>
          </span>
        </a>
        <span>{t.footer}</span>
        <a className="back-top" href="#top">
          {t.top} <ArrowUpRight size={13} />
        </a>
      </footer>
    </div>
  )
}
export default App
