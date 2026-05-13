import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ShopPage } from '../pages/ShopPage';
import { CartPage } from '../pages/CartPage';

test.describe('Cart Validation Tests', () => {

  test('Test Case 3 - Validate cart calculations', async ({ page }) => {

    const homePage = new HomePage(page);
    const shopPage = new ShopPage(page);
    const cartPage = new CartPage(page);

    await homePage.navigate('/');
    await homePage.goToShopPage();

    await shopPage.buyProduct('Stuffed Frog', 2);
    await shopPage.buyProduct('Fluffy Bunny', 5);
    await shopPage.buyProduct('Valentine Bear', 3);

    await shopPage.goToCart();

    await cartPage.verifySubtotal('Stuffed Frog', 2);
    await cartPage.verifySubtotal('Fluffy Bunny', 5);
    await cartPage.verifySubtotal('Valentine Bear', 3);

    const frogSubtotal = await cartPage.getSubtotal('Stuffed Frog');
    const bunnySubtotal = await cartPage.getSubtotal('Fluffy Bunny');
    const bearSubtotal = await cartPage.getSubtotal('Valentine Bear');

    const expectedTotal = frogSubtotal + bunnySubtotal + bearSubtotal;

    await cartPage.verifyTotal(expectedTotal);
  });
});