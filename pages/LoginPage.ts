import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  private readonly username = '#user-name';
  private readonly password = '#password';
  private readonly loginBtn = '#login-button';
  private readonly error = '[data-test="error"]';

  async open() {
    await this.page.goto('/');
    await expect(this.page.locator(this.loginBtn)).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.page.fill(this.username, username);
    await this.page.fill(this.password, password);
    await this.page.click(this.loginBtn);
  }

  async assertErrorContains(text: string) {
    await expect(this.page.locator(this.error)).toBeVisible();
    await expect(this.page.locator(this.error)).toContainText(text);
  }

  async assertOnLoginPage() {
    await expect(this.page.locator(this.loginBtn)).toBeVisible();
  }
}
