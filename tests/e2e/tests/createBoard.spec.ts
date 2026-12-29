import { test, expect } from '@playwright/test';
import { Dashboard } from '../pageObjects/Dashboard';

// TODO: Doesn't actually create a new project
// TODO: Doesn't create new board in new project -> variable for DashboardPageObject needed
// TODO: Page Object for login?
// TODO: dont't relaoad login page if logging in again

test.describe('addBoard', () => {
  test.beforeEach(async ({ page }) => {
    // log in and navigate to dashboard
    await page.goto('http://localhost:3000/login/');
    await page.locator("input[name='emailOrUsername']").fill('demo');
    await page.locator("input[name='password']").fill('demo');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator("div[title='Dashboard']")).toBeVisible({ timeout: 15000 });
    // create new user to execute the test with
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
    // log out with admin
    await page.locator('button[title="Profile and Settings"]').click();
    var popup = page.locator('[class^=Popup_popup]');
    await expect(popup).toBeVisible();
    await expect(popup.getByRole('button', { name: 'Profile' })).toBeVisible();
    await popup.getByRole('button', { name: 'Log Out' }).click();
    await expect(page).toHaveURL('http://localhost:3000/login');
    // log in with new user
    // await page.goto('http://localhost:3000/login/');
    await page.locator("input[name='emailOrUsername']").fill('alice@alice.com');
    await page.locator("input[name='password']").fill('aliceAlice123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator("div[title='Dashboard']")).toBeVisible({ timeout: 15000 });
    // create new project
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

  test.afterEach(async ({ page }) => {
    // log out with user
    await page.locator('button[title="Profile and Settings"]').click();
    var popup = page.locator('[class^=Popup_popup]');
    await expect(popup).toBeVisible();
    await expect(popup.getByRole('button', { name: 'Profile' })).toBeVisible();
    await popup.getByRole('button', { name: 'Log Out' }).click();
    await expect(page).toHaveURL('http://localhost:3000/login');
    // log in with admin
    //await page.goto('http://localhost:3000/login/');
    await page.locator("input[name='emailOrUsername']").fill('demo');
    await page.locator("input[name='password']").fill('demo');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator("div[title='Dashboard']")).toBeVisible({ timeout: 15000 });
    // navigate to edit users
    await page.getByRole('button', { name: 'Settings: Users' }).click();
    await expect(page).toHaveURL('http://localhost:3000/settings/users');
    await expect(page.locator("div[title='Settings: Users']")).toBeVisible();
    await page.getByRole('button', { name: "Add User" }).click();
    await expect(page.locator('[class^=PopupHeader_content]', { hasText: 'Add User' })).toBeVisible();
    // delete user
    const name = 'Alice';
    const userInTable = page.locator('[class*=NameCell]', { hasText: name });
    const userLineTable = page.locator('tr[class^=Table_bodyRow]').filter({ has: userInTable });
    await userLineTable.getByRole('button', { name: 'Edit User' }).click();
    var popup = page.locator('[class^=Popup_popup]')
    await expect(popup).toBeVisible();
    await expect(popup.getByRole('button', { name: 'Edit Information' })).toBeVisible();
    await popup.getByRole('button', { name: 'Delete User' }).click();
    await expect(page.locator('[class^=PopupHeader_content]', { hasText: 'Delete User' })).toBeVisible();
    await popup.getByRole('button', { name: 'Delete User' }).click();
    await expect(userLineTable).not.toBeVisible();
  });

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
