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


// test('createEmptyBoard', async ({ page }) => {
//   await page.getByRole('button', { name: 'Add Board' }).click();
//   await expect(page.locator("div.PopupHeader_content__i14Qi", { hasText: 'Add Board' })).toBeVisible();

//   //give the board a name
//   await page.getByRole('textbox', { name: 'Enter board Name' }).fill('Empty');
//   //select project
//   await page.getByRole('textbox', { name: 'Select Project' }).fill('Getting started');
//   await page.keyboard.press('Enter');
//   //choose template
//   await page.getByRole('textbox', { name: 'Empty' }).fill('Empty');
//   await page.keyboard.press('Enter');
//   //create board
//   await page.locator("button[type='submit']").click();
//   //check if project is there
//   await expect(page.getByRole('button', { name: 'Empty' })).toBeVisible();
//   await expect(page.locator(".BoardActions_title__jMP-z[title='Empty']")).toBeVisible();
//   await expect(page.locator("div[title='Done']")).toBeVisible();
// });

// test('createKanban', async ({ page }) => {
//   await page.getByRole('button', { name: 'Add Board' }).click();
//   await expect(page.locator("div.PopupHeader_content__i14Qi", { hasText: 'Add Board' })).toBeVisible();

//   //give the board a name
//   await page.getByRole('textbox', { name: 'Enter board Name' }).fill('Kanban');
//   //select project
//   await page.getByRole('textbox', { name: 'Select Project' }).fill('Getting started');
//   await page.keyboard.press('Enter');
//   //choose template
//   await page.getByRole('textbox', { name: 'Empty' }).fill('Kanban');
//   await page.keyboard.press('Enter');
//   //create board
//   await page.locator("button[type='submit']").click();
//   //check if project is there
//   await expect(page.getByRole('button', { name: 'Kanban' })).toBeVisible();
//   await expect(page.locator(".BoardActions_title__jMP-z[title='Kanban']")).toBeVisible();
//   await expect(page.locator("div[title='Open']")).toBeVisible();
//   await expect(page.locator("div[title='Todo']")).toBeVisible();
//   await expect(page.locator("div[title='In Progress']")).toBeVisible();
//   await expect(page.locator("div[title='To Test']")).toBeVisible();
//   await expect(page.locator("div[title='Done']")).toBeVisible();
// });

// });
