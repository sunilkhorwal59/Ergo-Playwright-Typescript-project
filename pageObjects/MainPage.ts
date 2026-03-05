import { Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class MainPage extends BasePage {

  // Locators
  readonly privatButton: Locator;
  readonly bedriftButton: Locator;
  readonly acceptCookiesBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.privatButton = page.getByRole('link', { name: 'Privat' }).first();
    this.bedriftButton = page.getByRole('link', { name: 'Bedrift' }).first();
    this.acceptCookiesBtn = page.getByRole('button', { name: /godta|accept|aksepter|tillat alle/i });
  }

  // Methods

  /** Navigate to the home page (uses baseURL from playwright.config.ts) */
  async navigateToHomePage(): Promise<void> {
    await this.navigateTo('/');
  }

  /** Accept the cookie consent popup if it appears */
  async acceptCookies(): Promise<void> {
    try {
      await this.acceptCookiesBtn.click({ timeout: 5000 });
    } catch {
      // Cookie popup didn't appear — continue
    }
  }

  /** Click "Privat" button in the navigation bar */
  async clickPrivatButton(): Promise<void> {
    await this.privatButton.click();
  }

  /** Click "Bedrift" (Company) button in the navigation bar */
  async clickBedriftButton(): Promise<void> {
    await this.bedriftButton.click();
  }
}
