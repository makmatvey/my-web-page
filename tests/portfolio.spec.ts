import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('production assets, CV and sections work at a repository subpath', async ({
  page,
  request,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Makushenka',
  )
  for (const section of ['about', 'work', 'stack', 'journey', 'contact'])
    await expect(page.locator(`#${section}`)).toBeAttached()
  for (const image of await page.locator('img').all()) {
    if (await image.isVisible()) await image.scrollIntoViewIfNeeded()
    await expect
      .poll(() =>
        image.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
        ),
      )
      .toBe(true)
    expect(await image.getAttribute('src')).toMatch(/^\.\//)
  }
  const cv = page.getByRole('link', { name: 'CV', exact: true })
  const response = await request.get(
    new URL((await cv.getAttribute('href'))!, page.url()).href,
  )
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toContain('application/pdf')
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  expect(errors).toEqual([])
})

test('project previews respond to role and theme selection', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('./')
  const preview = page.locator('#project-preview img')
  await page
    .getByRole('button', { name: 'Teacher dashboard', exact: true })
    .click()
  await expect(preview).toHaveAttribute('src', /teacher-light\.png$/)
  await expect(
    page.getByRole('button', { name: 'Teacher dashboard', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Switch color theme' }).click()
  await expect(preview).toHaveAttribute('src', /teacher-dark\.png$/)
  await expect
    .poll(() =>
      preview.evaluate(
        (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
      ),
    )
    .toBe(true)
  await page
    .getByRole('button', { name: 'Authentication', exact: true })
    .click()
  await expect(preview).toHaveAttribute('src', /login-dark\.png$/)
  await page.getByRole('button', { name: 'Switch to Russian' }).click()
  await expect(preview).toHaveAttribute('alt', 'Klasna — Авторизация')
  await page.getByText('Объём и технический контекст', { exact: true }).click()
  await expect(page.locator('.architecture')).toBeVisible()
  await expect(page).toHaveTitle(/Матвей Макушенко/)
})

test('language and theme persist after reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('./')
  await page.getByRole('button', { name: 'Switch to Russian' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await expect(
    page.getByRole('heading', { name: 'Избранные проекты.' }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Переключить цветовую тему' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(
    page.getByRole('button', { name: 'Переключить цветовую тему' }),
  ).toHaveAttribute('aria-pressed', 'true')
})

test('system theme is followed until an explicit choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('./')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: 'Switch color theme' }).click()
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('blocked browser storage does not break controls', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError')
      },
    })
  })
  await page.goto('./')
  await page.getByRole('button', { name: 'Switch to Russian' }).click()
  await page.getByRole('button', { name: 'Переключить цветовую тему' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('navigation supports keyboard, dismissal and anchor selection', async ({
  page,
  isMobile,
}) => {
  await page.goto('./')
  await page.keyboard.press('Tab')
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  if (!isMobile) {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const before = await page.locator('.sidebar').boundingBox()
    await page.locator('#work').scrollIntoViewIfNeeded()
    await expect(
      page
        .getByRole('navigation')
        .getByRole('link', { name: 'Work', exact: true }),
    ).toHaveAttribute('aria-current', 'location')
    const after = await page.locator('.sidebar').boundingBox()
    expect(Math.abs(after!.y - before!.y)).toBeLessThan(2)
    await expect(
      page.getByRole('link', { name: 'CV', exact: true }),
    ).toBeInViewport()
    return
  }
  const menu = page.getByRole('button', { name: 'Main menu' })
  await menu.click()
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await menu.click()
  await page.locator('.hero-intro').click()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await menu.click()
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Contact', exact: true })
    .click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('both languages and themes pass automated accessibility checks', async ({
  page,
}) => {
  await page.goto('./')
  for (const language of ['en', 'ru']) {
    for (const theme of ['light', 'dark']) {
      await page.emulateMedia({
        colorScheme: theme as 'light' | 'dark',
        reducedMotion: 'reduce',
      })
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
      expect(result.violations, `${language}/${theme}`).toEqual([])
    }
    if (language === 'en')
      await page.getByRole('button', { name: 'Switch to Russian' }).click()
  }
})

test('layout fits narrow screens and reduced motion is respected', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('./')
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBe(true)
    const clipped = await page
      .locator('h1, .hero-actions, .contact-mail')
      .evaluateAll((elements) =>
        elements.some(
          (element) => element.getBoundingClientRect().right > innerWidth,
        ),
      )
    expect(clipped, `clipped content at ${width}px`).toBe(false)
  }
  expect(
    await page
      .locator('.hero-copy')
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe('none')
})
