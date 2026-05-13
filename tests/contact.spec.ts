import { test } from '@playwright/test';
import { testData } from '../utils/testData';
import { HomePage } from '../pages/HomePage';
import { ContactPage } from '../pages/ContactPage';


test.describe('Contact Page Tests', () => {
  test('Test Case 1 - Validate mandatory errors', async ({ page }) => {

    const homePage = new HomePage(page);
    const contactPage = new ContactPage(page);

    await homePage.navigate('/');
    await homePage.goToContactPage();

    await contactPage.submitForm();

    await contactPage.verifyMandatoryErrors();

    await contactPage.enterMandatoryFields(
      testData.contact.forename,
      testData.contact.email,
      testData.contact.message
    );

    await contactPage.verifyErrorsGone();
  });

  test('Test Case 2 - Validate successful submission', async ({ page }) => {

    const homePage = new HomePage(page);
    const contactPage = new ContactPage(page);

    await homePage.navigate('/');
    await homePage.goToContactPage();

    await contactPage.enterMandatoryFields(
      testData.contact.forename,
      testData.contact.email,
      testData.contact.message
    );

    await contactPage.submitForm();

    await contactPage.verifySuccessfulSubmission();
  });
});