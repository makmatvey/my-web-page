import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig(({ mode }) => {
  const site = loadEnv(mode, process.cwd(), 'SITE_').SITE_URL
  const root = site ? new URL(site.replace(/\/?$/, '/')) : null
  if (root && root.protocol !== 'https:')
    throw new Error('SITE_URL must be an HTTPS URL')
  return {
    base: './',
    build: { assetsInlineLimit: 0 },
    plugins: [
      react(),
      {
        name: 'portfolio-metadata',
        apply: 'build',
        transformIndexHtml(html) {
          const tags: import('vite').HtmlTagDescriptor[] = [
            {
              tag: 'meta',
              attrs: {
                'http-equiv': 'Content-Security-Policy',
                content:
                  "default-src 'none'; script-src 'self'; worker-src 'self'; style-src 'self'; font-src 'self' blob:; img-src 'self' blob:; connect-src 'self'; base-uri 'self'; object-src 'none'; form-action 'none'",
              },
              injectTo: 'head-prepend',
            },
          ]
          if (root) {
            html = html.replace(
              'content="./portfolio-og.png"',
              'content="' + new URL('portfolio-og.png', root).href + '"',
            )
            tags.push(
              { tag: 'link', attrs: { rel: 'canonical', href: root.href } },
              {
                tag: 'meta',
                attrs: { property: 'og:url', content: root.href },
              },
            )
          }
          return { html, tags }
        },
      },
    ],
  }
})
