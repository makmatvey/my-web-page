import { preview } from 'vite'
import type { FullConfig } from '@playwright/test'

// Run the preview in-process so Windows does not leave an npm child listening.
export default async function startPreview(config: FullConfig) {
  const url = new URL(config.projects[0].use.baseURL!)
  const server = await preview({
    base: url.pathname,
    preview: { host: url.hostname, port: Number(url.port), strictPort: true },
  })
  return async () => {
    server.httpServer.closeAllConnections()
    await server.close()
  }
}
