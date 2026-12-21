import { test, expect } from '@playwright/test';
import { Dashboard } from '../pageObjects/Dashboard';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('addBoard', () => {
  // navigate to dashboard
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/login/');
    await page.locator("input[name='emailOrUsername']").fill('demo');
    await page.locator("input[name='password']").fill('demo');
    await page.getByRole('button', { name: 'Log in' }).click();
    // await page.locator("button[title='Log in']").click()

    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator("div[title='Dashboard']")).toBeVisible({ timeout: 15000 });
  });

  //test.afterEach(async) -> go back to dashboard? technically not needed

  // TODO: Logout after all tests

  test('createEmptyBoard', async ({ page }) => {
    const boardName = 'Empty';
    const templateName = 'Empty'
    const listNames = ['Done'];
    const DashboardPage = new Dashboard(page, boardName, templateName);
    await DashboardPage.createBoard(boardName, templateName, listNames);
  });

  test('createKanban', async ({ page }) => {
    const boardName = 'Kanban';
    const templateName = 'Kanban';
    const listNames = ['Open', 'Todo', 'In Progress', 'To Test', 'Done'];
    const DashboardPage = new Dashboard(page, boardName, templateName);
    await DashboardPage.createBoard(boardName, templateName, listNames);
  });
});
