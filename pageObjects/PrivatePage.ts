import { Locator, Page, expect } from '@playwright/test';
import BasePage from './BasePage';

export default class PrivatePage extends BasePage {

  // Locators
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h1');
  }

  // Methods

  /** Assert that "Privat helseforsikring" text is visible on the page */
  async verifyPrivateHealthInsuranceText(): Promise<void> {
    await expect(this.heading).toHaveText('Privat helseforsikring');
  }
}
