import { Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class BedriftPage extends BasePage {

  // Locators
  readonly requestDemoButton: Locator;

  constructor(page: Page) {
    super(page);
    this.requestDemoButton = page.getByRole('link', { name: 'Be om et tilbud' });
  }

  // Methods

  /** Scroll down to the "Request Demo" section and click the button */
  async scrollAndClickRequestDemo(): Promise<void> {
    await this.requestDemoButton.scrollIntoViewIfNeeded();
    await this.requestDemoButton.click();
  }
}
