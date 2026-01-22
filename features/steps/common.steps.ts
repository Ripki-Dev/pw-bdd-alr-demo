import { createBdd } from 'playwright-bdd';
import { test } from '../support/fixtures';

const { Given, When } = createBdd(test);

// Reusable login
Given(
  'I am logged in as {string} with password {string}',
  async ({ loginAs }, username: string, password: string) => {
    await loginAs(username, password);
  },
);

// Reusable add to cart
When('I add product {string} to cart', async ({ inventoryPage }, productName: string) => {
  await inventoryPage.addProductToCart(productName);
});
