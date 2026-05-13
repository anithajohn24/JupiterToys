import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async getPrice(product: string): Promise<number> {
    const row = this.page.locator(`tr:has-text("${product}")`);
    const text = await row.locator('td').nth(1).textContent();
    return parseFloat(text!.replace('$', ''));
  }

  async getSubtotal(product: string): Promise<number> {
    const row = this.page.locator(`tr:has-text("${product}")`);
    const text = await row.locator('td').nth(3).textContent();
    return parseFloat(text!.replace('$', ''));
  }

  async verifySubtotal(product: string, quantity: number) {
    const price = await this.getPrice(product);
    const subtotal = await this.getSubtotal(product);

    expect(subtotal).toBe(price * quantity);
  }

  async verifyTotal(expectedTotal: number) {
    const totalText = await this.page.locator('.total').textContent();
    const total = parseFloat(totalText!.replace('Total: ', '').replace('$', ''));

    expect(total).toBe(expectedTotal);
  }
}