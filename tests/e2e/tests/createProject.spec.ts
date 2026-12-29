import { test, expect } from '@playwright/test';
//import { Dashboard } from '../pageObjects/Dashboard';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('newProject', () => {
  // log in and navigate to dashboard
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/login/');
    await page.locator("input[name='emailOrUsername']").fill('demo');
    await page.locator("input[name='password']").fill('demo');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator("div[title='Dashboard']")).toBeVisible({ timeout: 15000 });
  });

  test('addProject', async ({ page }) => {
    const projectName = 'PlaywrightTests';
    const sidebar = page.locator('[class^=Sidebar_sidebar]');
    await sidebar.getByRole('button', { name: 'Add Project' }).click();
    var popup = page.locator('[class^=Popup_popup]');
    await expect(popup.locator('[class^=PopupHeader_content]', { hasText: 'Add Project' })).toBeVisible();
    await popup.getByPlaceholder('Enter project name...').fill(projectName);
    await popup.getByRole('button', { name: 'Add Project' }).click();
    await expect(page.locator('[class^=Header_title]', { hasText: projectName }));
    //await expect(page.getByRole('button', { name: projectName })).toBeVisible();
    await expect(sidebar.getByRole('button', { name: projectName })).toBeVisible();
    //var header = page.locator('[class^=Header_wrapper]');
    //await expect(header.locator('[class^=Header_title]', { hasText: projectName })).toBeVisible();
  });
});
