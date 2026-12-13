import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4173/my-web-page/',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    // Exercise the built application at a repository subpath, as on GitHub Pages.
    command:
      'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --base /my-web-page/',
    url: 'http://127.0.0.1:4173/my-web-page/',
    reuseExistingServer: false,
  },
})
