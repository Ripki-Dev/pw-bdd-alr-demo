import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  private readonly firstName = '[data-test="firstName"]';
  private readonly lastName = '[data-test="lastName"]';
  private readonly postalCode = '[data-test="postalCode"]';
  private readonly continueBtn = '[data-test="continue"]';
  private readonly finishBtn = '[data-test="finish"]';
  private readonly completeHeader = '[data-test="complete-header"]';

  async fillInfo(first: string, last: string, zip: string) {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
    await this.page.fill(this.firstName, first);
    await this.page.fill(this.lastName, last);
    await this.page.fill(this.postalCode, zip);
    await this.page.click(this.continueBtn);
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
  }

  async finish() {
    await this.page.click(this.finishBtn);
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
  }

  async assertComplete() {
    await expect(this.page.locator(this.completeHeader)).toBeVisible();
  }
}
