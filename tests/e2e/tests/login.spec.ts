import { test, expect } from '@playwright/test';

test('Login from LoginPage', async ({ page }) => {
  console.log(page)
  await page.goto('http://localhost:3000/login/');
  await page.locator("input[name='emailOrUsername']").fill('demo')
  await page.locator("input[name='password']").fill('demo')
  await page.getByRole('button', { name: 'Log in' }).click()
  // await page.locator("button[title='Log in']").click()

  await expect(page).toHaveURL('http://localhost:3000/')
  await expect(page.locator("div[title='Dashboard']")).toBeVisible({ timeout: 15000 })
})
