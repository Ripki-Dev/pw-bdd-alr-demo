import { createBdd } from 'playwright-bdd';
import { test } from '../support/fixtures';

const { Given, When, Then } = createBdd(test);

Then('cart badge should be {string}', async ({ inventoryPage }, badge: string) => {
  await inventoryPage.assertCartBadge(badge);
});

Then('cart should contain product {string}', async ({ inventoryPage, cartPage }, productName: string) => {
  await inventoryPage.openCart();
  await cartPage.assertHasProduct(productName);
});
