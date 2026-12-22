import { test, expect } from '@playwright/test';

test.describe('logout', () => {
  // navigate to dashboard
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/login/');
    await page.locator("input[name='emailOrUsername']").fill('demo');
    await page.locator("input[name='password']").fill('demo');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator("div[title='Dashboard']")).toBeVisible({ timeout: 15000 });
  });

  test('logoutFromAnywhere', async ({ page }) => {
    //await page.getByRole('button', { name: 'Profile and Settings' }).click();
    await page.locator('button[title="Profile and Settings"]').click();
    const popup = page.locator('[class^=Popup_popup]');
    await expect(popup).toBeVisible();
    await expect(popup.getByRole('button', { name: 'Profile' })).toBeVisible();
    await popup.getByRole('button', { name: 'Log Out' }).click();
    await expect(page).toHaveURL('http://localhost:3000/login');
  });
});
