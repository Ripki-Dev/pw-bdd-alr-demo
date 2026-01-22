import { createBdd } from 'playwright-bdd';
import { test } from '../support/fixtures';

const { Given, When, Then } = createBdd(test);

When('I logout', async ({ inventoryPage }) => {
  await inventoryPage.logout();
});

Then('I should be on the login page', async ({ loginPage }) => {
  await loginPage.assertOnLoginPage();
});
