import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  private readonly inventoryList = '[data-test="inventory-list"]';
  private readonly cartBadge = '[data-test="shopping-cart-badge"]';
  private readonly cartLink = '[data-test="shopping-cart-link"]';
  private readonly burgerBtn = '#react-burger-menu-btn';
  private readonly logoutLink = '[data-test="logout-sidebar-link"]';

  private addToCartBtnByProductName(name: string) {
    // cukup robust untuk SauceDemo
    return this.page.locator('[data-test="inventory-item"]').filter({
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: name }),
    }).locator('button:has-text("Add to cart")');
  }

  async assertOnPage() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.page.locator(this.inventoryList)).toBeVisible();
  }

  async addProductToCart(name: string) {
    await this.assertOnPage();
    const btn = this.addToCartBtnByProductName(name);
    await expect(btn).toBeVisible();
    await btn.click();
  }

  async assertCartBadge(value: string) {
    await expect(this.page.locator(this.cartBadge)).toHaveText(value);
  }

  async openCart() {
    await this.page.click(this.cartLink);
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async logout() {
    await this.assertOnPage();
    await this.page.click(this.burgerBtn);
    await expect(this.page.locator(this.logoutLink)).toBeVisible();
    await this.page.click(this.logoutLink);
  }
}
