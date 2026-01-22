import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  private readonly itemName = '[data-test="inventory-item-name"]';
  private readonly checkoutBtn = '[data-test="checkout"]';

  async assertOnPage() {
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async assertHasProduct(name: string) {
    await this.assertOnPage();
    await expect(this.page.locator(this.itemName).filter({ hasText: name })).toBeVisible();
  }

  async clickCheckout() {
    await this.page.click(this.checkoutBtn);
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
  }
}
