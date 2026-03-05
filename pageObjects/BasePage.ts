import { Locator, Page } from '@playwright/test';

/**
 * BasePage — shared foundation for all Page Objects.
 * Contains common helpers so child pages stay lean.
 */
export default class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ── Navigation ──────────────────────────────────────────

  /** Navigate to a path relative to baseURL */
  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /** Wait until the page reaches network-idle + DOM ready */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ── Element helpers ─────────────────────────────────────

  /** Scroll an element into view */
  async scrollTo(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /** Wait for an element to be visible */
  async waitForVisible(locator: Locator, timeout = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /** Click with built-in retry: waits for element, scrolls, then clicks */
  async safeClick(locator: Locator, timeout = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
    await locator.scrollIntoViewIfNeeded();
    await locator.click();
  }

  // ── Page info ───────────────────────────────────────────

  /** Get the current page title */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /** Get the current page URL */
  getCurrentUrl(): string {
    return this.page.url();
  }

  // ── Screenshots ─────────────────────────────────────────

  /** Take a screenshot with a descriptive name */
  async takeScreenshot(name: string): Promise<Buffer> {
    return this.page.screenshot({
      path: `test-results/screenshots/${name}.png`,
      fullPage: true,
    });
  }
}
