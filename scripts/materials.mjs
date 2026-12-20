import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
const b = await chromium.launch()
const p = await b.newPage()
const data = (path, type) =>
  'data:' + type + ';base64,' + readFileSync(path).toString('base64')
const image = (file) =>
  data(
    'public/images/' + file,
    'image/' + (file.endsWith('jpg') ? 'jpeg' : 'png'),
  )
const fonts = ['latin', 'cyrillic']
  .map(
    (name) =>
      `@font-face{font-family:Manrope;src:url(${data('node_modules/@fontsource-variable/manrope/files/manrope-' + name + '-wght-normal.woff2', 'font/woff2')});font-weight:200 800;unicode-range:${name === 'latin' ? 'U+0000-00FF,U+2000-206F' : 'U+0400-04FF'}}`,
  )
  .join('')
const github = 'https://github.com/makmatvey'
const link = (href, text) => `<a href="${href}">${text}</a>`
const photo = image('matsvey-profile.jpg')
const common = `<style>${fonts}*{box-sizing:border-box}body{margin:0;color:#172b45;font:500 14px/1.5 Manrope,Arial,sans-serif}h1,h2,h3,p{margin:0}h1{font-size:35px;line-height:1.2;letter-spacing:-1px}h2{font-size:18px;color:#076960;margin:20px 0 9px;border-bottom:1px solid #bdcfda;padding-bottom:4px}h3{font-size:15px;margin:10px 0 3px}p{margin:4px 0}a{color:#076960;text-underline-offset:3px;font-weight:700}header{display:flex;gap:22px;align-items:center;margin-bottom:14px}header img{width:98px;height:98px;object-fit:cover;border-radius:50%}strong{font-weight:800}header p{font-size:19px;font-weight:700;color:#076960}nav{display:flex;gap:8px 21px;flex-wrap:wrap;font-size:13px}main{margin:0 auto;width:210mm;padding:12mm 15mm}section{break-inside:avoid}@page{size:A4;margin:0}</style>`
for (const ru of [false, true]) {
  const t = (en, ruText) => (ru ? ruText : en)
  const name = t('Matsvey Makushenka', 'Матвей Макушенко')
  const title = t('Junior Fullstack Developer', 'Junior Fullstack-разработчик')
  await p.setContent(`<!doctype html><html lang="${t('en', 'ru')}"><meta charset="UTF-8"><title>${name} — ${title}</title>${common}<main>
<header><img src="${photo}" alt=""><div><h1>${name}</h1><p>${title}</p>${t('Minsk, Belarus · Schedule by agreement', 'Минск, Беларусь · График по договорённости')}</div></header>
<nav>${link('mailto:matvey.myown@gmail.com', 'matvey.myown@gmail.com')}${link('https://t.me/iqqmaxxingg', 't.me/iqqmaxxingg')}${link(github, 'github.com/makmatvey')}${link('https://www.linkedin.com/in/matsvey-makushenka-a296b0385', 'LinkedIn')}</nav>
<h2>${t('Profile', 'Профиль')}</h2>
<p>${t('I build web interfaces with JavaScript and connect them to REST APIs. I am learning Node.js and Express and looking for a junior role or internship where I can work across the stack.', 'Разрабатываю интерфейсы на JavaScript и подключаю их к REST API. Изучаю Node.js и Express. Ищу позицию junior или стажировку с возможностью работать над клиентской и серверной частями веб-приложений.')}</p>
<h2>${t('Projects', 'Проекты')}</h2>
<h3>Klasna · ${t('School portal prototype', 'Прототип школьной платформы')} · LBSU Hackathon 2026</h3>
<p>${t('Worked on the sign-in screen and student and teacher dashboards in a team of four. Used AI-assisted coding with React and TypeScript. The prototype brings together schedules, assignments and grades for two user roles.', 'В команде из четырёх человек участвовал в разработке экрана входа и кабинетов ученика и учителя. Работал с React и TypeScript с помощью ИИ. Прототип объединяет расписание, задания и оценки для двух ролей.')}</p>
${link(github + '/edtech-frontend', 'github.com/makmatvey/edtech-frontend')}
<h3>Belavia · ${t('Flight information board · ITSTEP coursework', 'Табло рейсов · Учебный проект ITSTEP')}</h3>
<p>${t('Built a three-page website with vanilla JavaScript, HTML and CSS. Loaded arrivals and departures from a REST API using JSON Server. Split the page logic into ES modules and configured a Parcel build.', 'Создал три страницы на HTML, CSS и JavaScript. Подключил табло прилётов и вылетов к REST API на JSON Server. Разделил логику страниц на ES-модули и настроил сборку через Parcel.')}</p>
${link(github + '/ITStepFinalProject', 'github.com/makmatvey/ITStepFinalProject')}
<h2>${t('Technical skills', 'Технические навыки')}</h2>
<p><strong>Frontend</strong> · HTML5, CSS3, JavaScript (ES6+), REST API</p>
<p><strong>${t('Tools', 'Инструменты')}</strong> · Git, GitHub, npm, Parcel, JSON Server</p>
<p><strong>${t('Learning', 'Изучаю')}</strong> · Node.js, Express, React, TypeScript</p>
<h2>${t('Achievements', 'Достижения')}</h2>
<p><strong>PROD · 2026</strong> — ${t('First qualifying round prizewinner and second round participant in the international software development olympiad.', 'Призёр первого отборочного этапа и участник второго этапа Международной олимпиады по промышленной разработке.')}</p>
<p>${link('https://www.codewars.com/users/makmatvey', 'Codewars')} · 5 kyu</p>
<h2>${t('Education and languages', 'Образование и языки')}</h2>
<p><strong>ITSTEP Academy</strong> · ${t('Programming, year 3', 'Программирование, 3-й год обучения')}</p>
<p>${t('Secondary school, Minsk · Expected graduation in 2028', 'Средняя школа, Минск · Планируемый выпуск в 2028 году')}</p>
<p>${t('Russian and Belarusian — native · English — B1', 'Русский и белорусский — родные · Английский — B1')}</p>
</main></html>`)
  await p.evaluate(() => document.fonts.ready)
  const height = await p.locator('main').evaluate((e) => e.offsetHeight)
  console.log(name, height)
  if (height > 1122) throw Error('CV exceeds A4')
  await p.pdf({
    path: 'public/Matsvey_Makushenka_CV' + (ru ? '_RU' : '') + '.pdf',
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  })
}
await p.setViewportSize({ width: 1200, height: 630 })
await p.setContent(
  `<!doctype html>${common}<style>body{background:#0f172a;color:#e2e8f0;display:flex;align-items:center;height:630px;padding-left:69px;gap:48px}section{flex:0 0 488px}h1{font-size:70px;letter-spacing:-3px;line-height:1.09;margin:40px 0 22px}p{font-size:28px;color:#5eead4}div{display:flex;align-items:center;gap:16px;font-size:29px;font-weight:800}div img{width:74px;height:74px;object-fit:cover;border-radius:50%}body>img{height:486px;border-radius:16px;border:2px solid #35465b}</style><section><div><img src="${photo}">Matsvey Makushenka</div><h1>Frontend Developer</h1><p>JavaScript · React · TypeScript</p></section><img src="${image('klasna-student-dark.png')}">`,
)
await p.evaluate(() => document.fonts.ready)
await p.screenshot({ path: 'public/portfolio-og.png' })
for (const key of [
  'matsvey-profile.jpg',
  ...['student', 'teacher', 'login'].flatMap((x) =>
    ['light', 'dark'].map((t) => 'klasna-' + x + '-' + t + '.png'),
  ),
]) {
  const encoded = await p.evaluate(async (src) => {
    const im = new Image()
    im.src = src
    await im.decode()
    const c = document.createElement('canvas')
    c.width = Math.min(
      im.naturalWidth,
      src.startsWith('data:image/jpeg') ? 240 : 1100,
    )
    c.height = Math.round((im.naturalHeight * c.width) / im.naturalWidth)
    const ctx = c.getContext('2d')
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(im, 0, 0, c.width, c.height)
    return c.toDataURL('image/webp', 0.91).split(',')[1]
  }, image(key))
  writeFileSync(
    'public/images/' + key.replace(/\.(png|jpg)$/, '.webp'),
    Buffer.from(encoded, 'base64'),
  )
}
await b.close()
