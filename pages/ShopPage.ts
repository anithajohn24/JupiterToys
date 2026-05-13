import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShopPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async buyProduct(productName: string, quantity: number) {
    for (let i = 0; i < quantity; i++) {
      await this.page.locator(`text=${productName}`).locator('..').getByText('Buy').click();
    }
  }

  async goToCart() {
    await this.page.click('#nav-cart');
  }
}