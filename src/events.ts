export const apiEnabled =
  document
    .querySelector('meta[name="portfolio-api"]')
    ?.getAttribute('content') === 'on'
export type Metric =
  | 'project_view'
  | 'demo_open'
  | 'github_click'
  | 'cv_open'
  | 'cv_download'
  | 'telegram_click'
  | 'email_click'
export function track(event: Metric, project = 'site') {
  if (!apiEnabled || navigator.doNotTrack === '1') return
  void fetch('./api/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, project }),
    keepalive: true,
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  }).catch(() => {})
}
