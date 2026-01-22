import { createBdd } from 'playwright-bdd';
import { test } from '../support/fixtures';

const { Given, When, Then } = createBdd(test);

Given('I open the application', async ({ loginPage }) => {
  await loginPage.open();
});

When(
  'I login with username {string} and password {string}',
  async ({ loginPage }, username: string, password: string) => {
    await loginPage.login(username, password);
  },
);

Then('I should be on the inventory page', async ({ inventoryPage }) => {
  await inventoryPage.assertOnPage();
});

Then('I should see login error message containing {string}', async ({ loginPage }, msg: string) => {
  await loginPage.assertErrorContains(msg);
});
