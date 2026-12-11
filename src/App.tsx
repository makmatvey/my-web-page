import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Menu, Moon, Sun, X, Code2, Terminal, Layers3, Globe2 } from 'lucide-react'

type Language = 'en' | 'ru'
const copy = {
  en: {
    nav: ['About', 'Work', 'Stack', 'Journey', 'Contact'],
    available: 'OPEN TO INTERNSHIPS & COLLABORATION',
    role: 'Full-Stack Developer',
    intro: 'I work across frontend and backend, building web interfaces and handling application data. My main team project is Klasna, an education platform for students and teachers.',
    subintro: 'Currently studying Express more deeply. React and TypeScript are part of my experience with Klasna.',
    explore: 'Explore selected work', contact: 'Get in touch', based: 'Based in Minsk, Belarus',
    aboutEyebrow: '01 / PROFILE', aboutTitle: 'Building things for the web,\none project at a time.',
    aboutText: 'I’m a high school student focused on full-stack web development. I started with C++ and algorithmic thinking, then moved into the JavaScript ecosystem. I enjoy working across the stack — from interface structure to server-side data handling.',
    fact1: 'Current focus', fact1v: 'Node.js · Express', fact2: 'Also used in projects', fact2v: 'React · TypeScript', fact3: 'Education', fact3v: 'ITSTEP Academy · Year 3', fact4: 'Graduation', fact4v: 'High school · 2028',
    workEyebrow: '02 / SELECTED WORK', workTitle: 'Selected work.', workDesc: 'A closer look at a team project.',
    featured: 'FEATURED PROJECT', team: 'Team of 3', status: 'Prototype · Not deployed', overview: 'ABOUT THE PROJECT', summary: 'Klasna brings student and teacher workflows into one education platform: schedules, grades, homework and learning materials. I contributed to the frontend as part of a three-person team; the backend uses TypeScript and SQLite3.',
    student: 'Student dashboard', teacher: 'Teacher dashboard', login: 'Authentication', screens: 'MORE SCREENS',
    stackEyebrow: '03 / TOOLKIT', stackTitle: 'Tools I work with.', stackDesc: 'Technologies used in coursework, personal practice and the Klasna team project.',
    frontend: 'FRONTEND', backend: 'BACKEND', languages: 'LANGUAGES', tools: 'TOOLS & WORKFLOW',
    journeyEyebrow: '04 / JOURNEY', journeyTitle: 'Learning in public.', education: 'EDUCATION', events: 'EVENTS & COMPETITIONS',
    school: 'Secondary school', schoolDesc: 'Mathematics and Russian · Expected graduation 2028', itstep: 'ITSTEP Academy', itstepDesc: 'Programming · Year 3', lbsu: 'LBSU Hackathon 2026', lbsuDesc: 'Participant · Team of three · Klasna project', prod: 'PROD Olympiad 2027', prodDesc: 'First qualifying stage · Results pending',
    community: 'COMMUNITY', communityDesc: 'I practise problem-solving on Codewars and use GitHub to manage and share project work.',
    contactEyebrow: '05 / CONTACT', contactTitle: 'Have a project in mind?\nLet’s talk.', contactDesc: 'I’m interested in internships, collaborative projects and meeting people who build useful things.',
    email: 'EMAIL', socials: 'ELSEWHERE', stackNote: 'Currently learning: Express. Next: Angular and Docker.', footer: 'Designed and built by Matsvey Makushenka.', top: 'BACK TO TOP',
  },
  ru: {
    nav: ['Обо мне', 'Проекты', 'Стек', 'Путь', 'Контакты'],
    available: 'ОТКРЫТ К СТАЖИРОВКАМ И СОТРУДНИЧЕСТВУ', role: 'Full-Stack Developer',
    intro: 'Работаю с frontend и backend: создаю веб-интерфейсы и реализую обработку данных. Главный командный проект — Klasna, образовательная платформа для учеников и учителей.',
    subintro: 'Сейчас углубляю знания Express. React и TypeScript использовал при разработке Klasna.',
    explore: 'Смотреть проекты', contact: 'Связаться', based: 'Минск, Беларусь',
    aboutEyebrow: '01 / ПРОФИЛЬ', aboutTitle: 'Создаю веб-продукты,\nпроект за проектом.',
    aboutText: 'Я учусь в старшей школе и развиваюсь в full-stack веб-разработке. Начинал с C++ и алгоритмического мышления, затем перешёл к экосистеме JavaScript. Мне интересно работать на разных уровнях приложения — от интерфейса до серверной обработки данных.',
    fact1: 'Текущий фокус', fact1v: 'Node.js · Express', fact2: 'Использовал в проектах', fact2v: 'React · TypeScript', fact3: 'Обучение', fact3v: 'ITSTEP Academy · 3-й год', fact4: 'Окончание школы', fact4v: '2028 год',
    workEyebrow: '02 / ИЗБРАННЫЙ ПРОЕКТ', workTitle: 'Избранный проект.', workDesc: 'Коротко о командной разработке Klasna.',
    featured: 'ГЛАВНЫЙ ПРОЕКТ', team: 'Команда из 3 человек', status: 'Прототип · Не развёрнут', overview: 'О ПРОЕКТЕ', summary: 'Klasna объединяет в одной образовательной платформе расписание, оценки, домашние задания и учебные материалы для учеников и учителей. Я участвовал во frontend-разработке в команде из трёх человек; backend использует TypeScript и SQLite3.',
    student: 'Кабинет ученика', teacher: 'Кабинет учителя', login: 'Авторизация', screens: 'ЭКРАНЫ ПРОДУКТА',
    stackEyebrow: '03 / ИНСТРУМЕНТЫ', stackTitle: 'Технологии в работе.', stackDesc: 'Технологии из учебных, личных и командных проектов.',
    frontend: 'FRONTEND', backend: 'BACKEND', languages: 'ЯЗЫКИ', tools: 'ИНСТРУМЕНТЫ И ПРОЦЕССЫ',
    journeyEyebrow: '04 / ПУТЬ', journeyTitle: 'Учусь и практикуюсь.', education: 'ОБРАЗОВАНИЕ', events: 'МЕРОПРИЯТИЯ И ОЛИМПИАДЫ',
    school: 'Средняя школа', schoolDesc: 'Математика и русский язык · Окончание в 2028 году', itstep: 'ITSTEP Academy', itstepDesc: 'Программирование · 3-й год обучения', lbsu: 'LBSU Hackathon 2026', lbsuDesc: 'Участник · Команда из трёх человек · Проект Klasna', prod: 'PROD Olympiad 2027', prodDesc: 'Первый отборочный этап · Результаты ожидаются',
    community: 'СООБЩЕСТВО', communityDesc: 'Решаю задачи на Codewars и использую GitHub для совместной работы и публикации проектов.',
    contactEyebrow: '05 / КОНТАКТЫ', contactTitle: 'Есть идея или проект?\nБуду рад обсудить.', contactDesc: 'Интересны стажировки, совместные проекты и знакомство с людьми, которые создают полезные продукты.',
    email: 'ПОЧТА', socials: 'ССЫЛКИ', stackNote: 'Сейчас изучаю: Express. Далее: Angular и Docker.', footer: 'Дизайн и разработка — Matsvey Makushenka.', top: 'НАВЕРХ',
  }
}
const tech = [
  { title: 'frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'React', 'Vite', 'React Router'] },
  { title: 'backend', items: ['Node.js', 'Express', 'TypeScript', 'SQLite3', 'JSON Server'] },
  { title: 'languages', items: ['JavaScript', 'C++', 'Bash'] },
  { title: 'tools', items: ['Git & GitHub', 'Vercel', 'Vite', 'npm', 'Bash'] },
]
const screenshots = [
  { src: '/images/klasna-teacher-dark.png', label: 'teacher' },
  { src: '/images/klasna-login-light.png', label: 'login' },
]
function App() {
  const [lang, setLang] = useState<Language>('en')
  const [dark, setDark] = useState(false)
  const [menu, setMenu] = useState(false)
  const t = copy[lang]
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const labels = ['about', 'work', 'stack', 'journey', 'contact']
  const techTitles = [t.frontend, t.backend, t.languages, t.tools]
  return <div className="site-shell">
    <header className="topbar">
      <a className="wordmark" href="#top" aria-label="Matsvey Makushenka home"><span className="mark">M<span>.</span></span><span className="wordmark-name">MATSV<span>EY</span></span></a>
      <nav className={`nav ${menu ? 'nav-open' : ''}`}>
        {t.nav.map((item, i) => <a key={item} href={`#${labels[i]}`} onClick={() => setMenu(false)}>{item}</a>)}
      </nav>
      <div className="top-actions">
        <button className="text-control" onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}>{lang === 'en' ? 'RU' : 'EN'}</button>
        <button className="icon-control" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
        <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
      </div>
    </header>
    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-grid-mark" aria-hidden="true" />
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.55}} className="eyebrow"><span className="status-dot"/>{t.available}</motion.div>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.08}}>Matsvey<br/><span>Makushenka</span><i className="accent-dot">.</i></motion.h1>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.2}} className="hero-role">{t.role}<span className="role-line"/></motion.div>
          <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.28}} className="hero-intro">{t.intro}</motion.p>
          <p className="hero-subintro">{t.subintro}</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">{t.explore}<ArrowDownRight size={17}/></a><a className="button button-quiet" href="mailto:matvey.myown@gmail.com">{t.contact}<ArrowUpRight size={16}/></a><a className="button button-quiet" href="/Matsvey_Makushenka_CV.pdf" target="_blank" rel="noreferrer">CV <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="hero-side">
          <div className="profile-card"><div className="orbit-top"><span>MM / 2026</span><span>01—05</span></div><div className="profile-photo"><img src="/images/matsvey-profile.jpg" alt="Matsvey Makushenka"/><span className="profile-photo-label">FULL-STACK DEVELOPER</span></div><div className="orbit-bottom"><span>BUILDING FOR THE WEB</span><span>53°54′N 27°34′E</span></div></div>
          <div className="hero-meta"><span>{t.based}</span><span className="mono">{new Date().getFullYear()} ©</span></div>
        </div>
        <div className="hero-index mono">SCROLL TO EXPLORE <ArrowDownRight size={14}/></div>
      </section>

      <section id="about" className="section section-wrap about-section">
        <div className="section-heading"><span className="eyebrow">{t.aboutEyebrow}</span><span className="section-rule"/></div>
        <div className="about-layout"><h2>{t.aboutTitle.split('\n').map((line,i)=><span key={i}>{line}</span>)}</h2><div className="about-content"><p className="lead-copy">{t.aboutText}</p><div className="facts-grid">{[[t.fact1,t.fact1v],[t.fact2,t.fact2v],[t.fact3,t.fact3v],[t.fact4,t.fact4v]].map(([k,v])=><div className="fact" key={k}><span>{k}</span><strong>{v}</strong></div>)}</div></div></div>
      </section>

      <section id="work" className="section section-wrap work-section">
        <div className="section-heading"><span className="eyebrow">{t.workEyebrow}</span><span className="section-rule"/></div>
        <div className="section-title-row"><h2>{t.workTitle}</h2><p>{t.workDesc}</p></div>
        <article className="project-card">
          <div className="project-topline"><span className="project-number mono">01 / CASE STUDY</span><span className="project-featured">{t.featured}</span></div>
          <div className="project-heading"><div><h3>Klasna<span className="accent-dot">.</span></h3><p>Education platform / 2026</p></div><a className="round-link" href="https://github.com/makmatvey/edtech-frontend" target="_blank" rel="noreferrer" aria-label="Open Klasna on GitHub"><ArrowUpRight/></a></div>
          <div className="project-tags"><span>React</span><span>TypeScript</span><span>Vite</span><span>React Router</span><span>SQLite3</span></div>
          <div className="project-image-main"><img src="/images/klasna-student-light.png" alt="Klasna student dashboard interface"/><div className="image-caption"><span>01 — STUDENT WORKSPACE</span><span>LIGHT THEME</span></div></div>
          <div className="project-details project-details-compact"><div><span className="detail-label">{t.overview}</span><p>{t.summary}</p></div></div>
          <div className="project-meta-row"><span>{t.team}</span><span>{t.status}</span><a href="https://github.com/makmatvey/edtech-frontend" target="_blank" rel="noreferrer">SOURCE CODE <ArrowUpRight size={14}/></a></div>
          <div className="screens-label"><span>{t.screens}</span><span className="mono">02 VIEWS</span></div>
          <div className="screens-grid">{screenshots.map((s,i)=><figure className="screen-shot" key={s.src}><img src={s.src} alt={`${s.label} view of Klasna`}/><figcaption><span>0{i+2} / {s.label === 'student' ? t.student : s.label === 'teacher' ? t.teacher : t.login}</span><ArrowUpRight size={14}/></figcaption></figure>)}</div>
        </article>
      </section>

      <section id="stack" className="section section-wrap stack-section">
        <div className="section-heading"><span className="eyebrow">{t.stackEyebrow}</span><span className="section-rule"/></div>
        <div className="section-title-row"><h2>{t.stackTitle}</h2><p>{t.stackDesc}</p></div>
        <div className="stack-grid">{tech.map((group,i)=><div className="stack-card" key={group.title}><div className="stack-card-top"><span className="mono">0{i+1}</span>{i===0?<Code2/>:i===1?<Layers3/>:i===2?<Terminal/>:<Globe2/>}</div><h3>{techTitles[i]}</h3><div className="tech-list">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
        <p className="stack-note">{t.stackNote}</p>
      </section>

      <section id="journey" className="section section-wrap journey-section">
        <div className="section-heading"><span className="eyebrow">{t.journeyEyebrow}</span><span className="section-rule"/></div>
        <h2>{t.journeyTitle}</h2>
        <div className="journey-grid"><div className="journey-column"><span className="detail-label">{t.education}</span><div className="timeline-item"><span className="timeline-year">2028</span><div><h3>{t.school}</h3><p>{t.schoolDesc}</p></div></div><div className="timeline-item"><span className="timeline-year">NOW</span><div><h3>{t.itstep}</h3><p>{t.itstepDesc}</p></div></div></div><div className="journey-column"><span className="detail-label">{t.events}</span><div className="timeline-item"><span className="timeline-year">2026</span><div><h3>{t.lbsu}</h3><p>{t.lbsuDesc}</p><a className="inline-link" href="https://www.lbsuhack.by/" target="_blank" rel="noreferrer">LBSU website <ArrowUpRight size={13}/></a></div></div><div className="timeline-item"><span className="timeline-year">2027</span><div><h3>{t.prod}</h3><p>{t.prodDesc}</p></div></div></div></div>
        <div className="community-strip"><div><span className="detail-label">{t.community}</span><p>{t.communityDesc}</p></div><a href="https://www.codewars.com/users/makmatvey" target="_blank" rel="noreferrer">CODEWARS · 6 KYU <ArrowUpRight size={15}/></a></div>
      </section>

      <section id="contact" className="section section-wrap contact-section">
        <div className="section-heading"><span className="eyebrow">{t.contactEyebrow}</span><span className="section-rule"/></div>
        <div className="contact-layout"><div><h2>{t.contactTitle.split('\n').map((line,i)=><span key={i}>{line}</span>)}</h2><p>{t.contactDesc}</p></div><a className="contact-mail" href="mailto:matvey.myown@gmail.com"><span>{t.email}</span><strong>matvey.myown@gmail.com</strong><ArrowUpRight/></a></div>
        <div className="social-row"><span className="detail-label">{t.socials}</span><div><a href="https://github.com/makmatvey" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/matsvey-makushenka-a296b0385" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a><a href="https://t.me/iqqmaxxingg" target="_blank" rel="noreferrer">Telegram <ArrowUpRight size={13}/></a></div></div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="wordmark" href="#top"><span className="mark">M<span>.</span></span><span className="wordmark-name">MATSV<span>EY</span></span></a><span>{t.footer}</span><a className="back-top" href="#top">{t.top} <ArrowUpRight size={13}/></a></footer>
  </div>
}
export default App
