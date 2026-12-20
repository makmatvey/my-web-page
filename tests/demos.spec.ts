import { test, expect } from '@playwright/test'
test.use({ locale: 'ru-RU', reducedMotion: 'reduce' })
test('Russian first visit, materials and project flows', async ({
  page,
  request,
}) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('./')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await expect(page.locator('.gallery')).toContainText('четырёх')
  const diploma = page.getByRole('link', { name: /Диплом/ })
  const response = await request.get(
    new URL((await diploma.getAttribute('href'))!, page.url()).href,
  )
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  const modal = page.getByRole('dialog')
  await page.locator('.hero .resume-link').click()
  await expect(modal.locator('.cv-viewport')).toHaveAttribute(
    'aria-busy',
    'false',
    { timeout: 15000 },
  )
  await expect(modal.locator('.textLayer')).toContainText('PROD')
  await expect(modal.locator('.textLayer')).toContainText('Fullstack')
  await expect(modal.locator('.cv-download')).toHaveAttribute(
    'download',
    /RU.pdf/,
  )
  await page.keyboard.press('Escape')
  await page.locator('#klasna .demo-button').click()
  await modal.locator('select').selectOption('8')
  await modal.getByText('Сохранить оценку').click()
  await modal.getByText('Ученик', { exact: true }).click()
  await expect(modal.getByText(/Моя оценка/)).toContainText('8')
  await modal.getByRole('button', { name: 'Закрыть' }).click()
  await page.locator('#belavia .demo-button').click()
  await expect(modal.locator('tbody tr')).toHaveCount(12)
  await modal.getByText('Вылеты').click()
  await expect(modal.getByText('Время вылета')).toBeVisible()
  await expect(modal.getByText('Время прибытия')).toHaveCount(0)
  await modal.getByText('Прилёты').click()
  await expect(modal.getByText('Время прибытия')).toBeVisible()
  await page.keyboard.press('Escape')
  await page.locator('#srez .demo-button').click()
  await modal.getByText('Подтвердить запись').click()
  await expect(modal.locator('select').last()).toHaveValue('11:00')
  await modal.getByText(/Администратор/).click()
  await modal.getByText('Отменить').click()
  await expect(modal.getByText('Нет записей')).toBeVisible()
  expect(errors).toEqual([])
})
test('no horizontal overflow in either language', async ({ page }) => {
  await page.goto('./')
  for (const width of [320, 360, 390, 600, 768, 981, 1024, 1280, 1366, 1440]) {
    await page.setViewportSize({ width, height: 768 })
    for (const lang of ['ru', 'en']) {
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        lang + width,
      ).toBeTruthy()
      await expect(page.locator('.hero .primary')).toBeInViewport()
      await page.locator('.controls button').first().click()
    }
  }
})
