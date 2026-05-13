import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  readonly submitButton = 'a.btn-contact';
  readonly forename = '#forename';
  readonly email = '#email';
  readonly message = '#message';

  async submitForm() {
    await this.page.click(this.submitButton);
  }

  async enterMandatoryFields(name: string, email: string, message: string) {
    await this.page.fill(this.forename, name);
    await this.page.fill(this.email, email);
    await this.page.fill(this.message, message);
  }

  async verifyMandatoryErrors() {
    await expect(this.page.locator('#forename-err'))
      .toContainText('Forename is required');

    await expect(this.page.locator('#email-err'))
      .toContainText('Email is required');

    await expect(this.page.locator('#message-err'))
      .toContainText('Message is required');
  }

  async verifyErrorsGone() {
    await expect(this.page.locator('#forename-err')).toBeHidden();
    await expect(this.page.locator('#email-err')).toBeHidden();
    await expect(this.page.locator('#message-err')).toBeHidden();
  }

  async verifySuccessfulSubmission() {

  // Wait for success message to appear
  await this.page.waitForSelector('.alert-success', {
    state: 'visible',
    timeout: 20000
  });

  await expect(this.page.locator('.alert-success'))
    .toContainText('we appreciate your feedback');
}
}