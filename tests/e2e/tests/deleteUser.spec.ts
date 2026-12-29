import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('deleteUser', () => {
  test.beforeEach(async ({ page }) => {
    // navigate to dashboard
    await page.goto('http://localhost:3000/login/');
    await page.locator("input[name='emailOrUsername']").fill('demo');
    await page.locator("input[name='password']").fill('demo');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator("div[title='Dashboard']")).toBeVisible({ timeout: 15000 });
    // add user
    const email = 'alice@alice.com';
    const password = 'aliceAlice123'
    const name = 'Alice'
    await page.getByRole('button', { name: 'Settings: Users' }).click();
    await expect(page).toHaveURL('http://localhost:3000/settings/users');
    await expect(page.locator("div[title='Settings: Users']")).toBeVisible();
    await page.getByRole('button', { name: "Add User" }).click();
    await expect(page.locator('[class^=PopupHeader_content]', { hasText: 'Add User' })).toBeVisible();
    await page.locator("input[name='email']").fill(email);
    await page.locator("input[name='password']").fill(password);
    await page.locator("input[name='name']").fill(name);
    const popupContent = page.locator('[class^=PopupContent_wrapper]');
    await popupContent.getByRole('button', { name: "Add User" }).click();
    await expect(page.locator('[class*=NameCell]', { hasText: name })).toBeVisible();
    await expect(page.locator('[class*=UsersSettings_cell]', { hasText: email })).toBeVisible();
  });

  test('deleteUserAsAdmin', async ({ page }) => {
    // await page.goto('http://localhost:3000/settings/users');
    // await expect(page.locator("div[title='Settings: Users']")).toBeVisible();
    // await expect(page.locator('[class*=NameCell]', { hasText: name })).toBeVisible();
    // await expect(page.locator('[class*=UsersSettings_cell]', { hasText: email })).toBeVisible();
    const name = 'Alice';
    const userInTable = page.locator('[class*=NameCell]', { hasText: name });
    const userLineTable = page.locator('tr[class^=Table_bodyRow]').filter({ has: userInTable });
    await userLineTable.getByRole('button', { name: 'Edit User' }).click();
    const popup = page.locator('[class^=Popup_popup]')
    await expect(popup).toBeVisible();
    await expect(popup.getByRole('button', { name: 'Edit Information' })).toBeVisible();
    await popup.getByRole('button', { name: 'Delete User' }).click();
    await expect(page.locator('[class^=PopupHeader_content]', { hasText: 'Delete User' })).toBeVisible();
    await popup.getByRole('button', { name: 'Delete User' }).click();
    await expect(userLineTable).not.toBeVisible();
  });
});
