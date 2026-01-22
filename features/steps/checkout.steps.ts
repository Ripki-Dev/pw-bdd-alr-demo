import { createBdd } from 'playwright-bdd';
import { test } from '../support/fixtures';

const { Given, When, Then } = createBdd(test);

When(
  'I checkout with first name {string} last name {string} zip {string}',
  async ({ inventoryPage, cartPage, checkoutPage }, first: string, last: string, zip: string) => {
    await inventoryPage.openCart();
    await cartPage.clickCheckout();
    await checkoutPage.fillInfo(first, last, zip);
    await checkoutPage.finish();
  },
);

Then('I should see checkout complete page', async ({ checkoutPage }) => {
  await checkoutPage.assertComplete();
});
