import { test, expect } from '@playwright/test';

test('createEmptyBoard', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Board' }).click();
  await expect(page.locator("div.PopupHeader_content__i14Qi", { hasText: 'Add Board' })).toBeVisible();

  //give the board a name
  await page.getByRole('textbox', { name: 'Enter board Name' }).fill('Empty');
  //select project
  await page.getByRole('textbox', { name: 'Select Project' }).fill('Getting started');
  await page.keyboard.press('Enter');
  //choose template
  await page.getByRole('textbox', { name: 'Empty' }).fill('Empty');
  await page.keyboard.press('Enter');
  //create board
  await page.locator("button[type='submit']").click();
  //check if project is there
  await expect(page.getByRole('button', { name: 'Empty' })).toBeVisible();
  await expect(page.locator(".BoardActions_title__jMP-z[title='Empty']")).toBeVisible();
  await expect(page.locator("div[title='Done']")).toBeVisible();
});

test('createKanban', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Board' }).click();
  await expect(page.locator("div.PopupHeader_content__i14Qi", { hasText: 'Add Board' })).toBeVisible();

  //give the board a name
  await page.getByRole('textbox', { name: 'Enter board Name' }).fill('Kanban');
  //select project
  await page.getByRole('textbox', { name: 'Select Project' }).fill('Getting started');
  await page.keyboard.press('Enter');
  //choose template
  await page.getByRole('textbox', { name: 'Empty' }).fill('Kanban');
  await page.keyboard.press('Enter');
  //create board
  await page.locator("button[type='submit']").click();
  //check if project is there
  await expect(page.getByRole('button', { name: 'Kanban' })).toBeVisible();
  await expect(page.locator(".BoardActions_title__jMP-z[title='Kanban']")).toBeVisible();
  await expect(page.locator("div[title='Open']")).toBeVisible();
  await expect(page.locator("div[title='Todo']")).toBeVisible();
  await expect(page.locator("div[title='In Progress']")).toBeVisible();
  await expect(page.locator("div[title='To Test']")).toBeVisible();
  await expect(page.locator("div[title='Done']")).toBeVisible();
});
