import { expect, Locator, Page } from '@playwright/test';

export class Dashboard {
  public readonly page: Page;
  public readonly addBoardButton: Locator;
  public readonly popupaddBoard: Locator;
  public readonly textboxBoard: Locator;
  public readonly textboxSelectProject: Locator;
  public readonly textboxTemplate: Locator;
  // public readonly nameOfList: Locator;
  public readonly submitButton: Locator;
  public readonly projectInList: Locator;
  public readonly projectInBoard: Locator;

  constructor(page: Page, boardName: string) {
    this.page = page;
    this.addBoardButton = this.page.getByRole('button', { name: 'Add Board' });
    this.popupaddBoard = this.page.locator("div.PopupHeader_content__i14Qi", { hasText: 'Add Board' });
    this.textboxBoard = this.page.getByRole('textbox', { name: 'Enter board Name' });
    this.textboxSelectProject = this.page.getByRole('textbox', { name: 'Select Project' });
    this.textboxTemplate = this.page.getByRole('textbox', { name: 'Empty' });
    // this.nameOfList = this.page.locator("div[title='Done']");
    this.submitButton = this.page.locator("button[type='submit']");
    this.projectInList = this.page.getByRole('button', { name: boardName });
    this.projectInBoard = this.page.locator(`.BoardActions_title__jMP-z[title='${boardName}']`);
  }

  getListItem(name: string) {
    return this.page.locator(`div[title='${name}']`);
  }

  public async createBoard(boardName: string, listOfLists: string[]): Promise<void> {
    await this.addBoardButton.click();
    await expect(this.popupaddBoard).toBeVisible();

    await this.textboxBoard.fill(boardName);
    await this.textboxSelectProject.fill('Getting started')
    await this.page.keyboard.press('Enter');

    await this.textboxTemplate.fill(boardName);
    await this.page.keyboard.press('Enter');

    await this.submitButton.click();

    await expect(this.projectInList).toBeVisible();
    await expect(this.projectInBoard).toBeVisible();
    for (const listName of listOfLists) {
      await expect.soft(this.getListItem(listName)).toBeVisible();
    }
  }
}


//         //check if project is there
//         await expect(page.getByRole('button', { name: 'Empty' })).toBeVisible();
//         await expect(page.locator(".BoardActions_title__jMP-z[title='Empty']")).toBeVisible();
//   }
// }
