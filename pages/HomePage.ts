import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async goToContactPage() {
    await this.page.click('a[href="#/contact"]');
  }

  async goToShopPage() {
    await this.page.click('a[href="#/shop"]');
  }
}