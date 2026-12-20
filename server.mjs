import { DatabaseSync } from 'node:sqlite'
import express from 'express'
import { readFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
const dist = fileURLToPath(new URL('./dist/', import.meta.url))
const path = resolve(process.env.DATA_DIR || '.data')
mkdirSync(path, { recursive: true })
const db = new DatabaseSync(resolve(path, 'portfolio.sqlite'))
db.exec(`
CREATE TABLE IF NOT EXISTS totals(day TEXT, event TEXT, project TEXT, count INTEGER, PRIMARY KEY(day,event,project));
CREATE TABLE IF NOT EXISTS bookings(session TEXT, date TEXT, time TEXT, barber INTEGER, service INTEGER, created INTEGER DEFAULT (unixepoch()), PRIMARY KEY(session,date,time,barber));
`)
if (process.argv.includes('--stats')) {
  console.table(
    db.prepare('SELECT * FROM totals ORDER BY day DESC,project,event').all(),
  )
  db.close()
} else {
  const app = express()
  app.disable('x-powered-by')
  app.use((_req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff')
    res.set('X-Frame-Options', 'DENY')
    next()
  })
  app.use('/api', express.json({ limit: '1kb' }), (_req, res, next) => {
    res.set('Cache-Control', 'no-store')
    next()
  })
  const stats = db.prepare(
    "INSERT INTO totals VALUES(date('now'),?,?,1) ON CONFLICT(day,event,project) DO UPDATE SET count=count+1",
  )
  const events = [
    'project_view',
    'demo_open',
    'github_click',
    'cv_open',
    'cv_download',
    'telegram_click',
    'email_click',
  ]
  app.post('/api/events', (req, res) => {
    const { event, project } = req.body ?? {}
    if (
      !events.includes(event) ||
      !['site', 'klasna', 'belavia', 'srez'].includes(project)
    )
      return res.sendStatus(400)
    stats.run(event, project)
    res.sendStatus(204)
  })
  const expired = db.prepare(
    'DELETE FROM bookings WHERE created < unixepoch()-3600',
  )
  expired.run()
  setInterval(() => expired.run(), 600000).unref()
  const list = db.prepare(
    'SELECT barber,service,date,time FROM bookings WHERE session=? ORDER BY date,time',
  )
  const insert = db.prepare(
    'INSERT OR IGNORE INTO bookings (session,date,time,barber,service) VALUES(?,?,?,?,?)',
  )
  const remove = db.prepare(
    'DELETE FROM bookings WHERE session=? AND date=? AND time=? AND barber=?',
  )
  app.all('/api/bookings/:session', (req, res) => {
    const { session } = req.params
    if (!/^[0-9a-f-]{36}$/.test(session)) return res.sendStatus(400)
    if (!['POST', 'DELETE', 'GET'].includes(req.method))
      return res.sendStatus(405)
    if (req.method !== 'GET') {
      const { barber, service, date, time } = req.body ?? {}
      if (
        ![0, 1].includes(barber) ||
        ![0, 1, 2].includes(service) ||
        !['10:00', '11:00', '13:00', '15:00', '17:00'].includes(time) ||
        typeof date !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date)) ||
        Math.abs(Date.parse(date) - Date.now()) > 5 * 86400000
      )
        return res.sendStatus(400)
      if (req.method === 'POST') {
        if (!insert.run(session, date, time, barber, service).changes)
          res.status(409)
      } else remove.run(session, date, time, barber)
    }
    res.json(list.all(session))
  })
  const html = readFileSync(resolve(dist, 'index.html'), 'utf8').replace(
    'name="portfolio-api" content="off"',
    'name="portfolio-api" content="on"',
  )
  app.get(['/', '/index.html'], (_req, res) => res.type('html').send(html))
  app.use(express.static(dist, { index: false }))
  app.listen(
    Number(process.env.PORT || 4174),
    process.env.HOST || '127.0.0.1',
    () => console.log('Portfolio server ready'),
  )
}
