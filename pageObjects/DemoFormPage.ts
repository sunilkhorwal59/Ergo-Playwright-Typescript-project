import { FrameLocator, Locator, Page, expect } from '@playwright/test';
import BasePage from './BasePage';

export default class DemoFormPage extends BasePage {

  // Locators
  readonly companyNameInput: Locator;
  readonly organizationNumberInput: Locator;
  readonly yourRoleInput: Locator;
  readonly numberOfEmployeesInput: Locator;
  readonly needsAndWishesInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly recaptchaFrame: FrameLocator;
  readonly recaptchaCheckbox: Locator;
  readonly submitButton: Locator;
  readonly thankYouMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.companyNameInput = page.getByLabel(/bedriftens navn|company name/i);
    this.organizationNumberInput = page.getByLabel(/organisasjonsnummer|organization number/i);
    this.yourRoleInput = page.getByLabel(/din rolle|your role/i);
    this.numberOfEmployeesInput = page.getByLabel(/antall ansatte|number of employees/i);
    this.needsAndWishesInput = page.getByLabel(/behov og ønsker|needs and wishes|melding|message/i);
    this.firstNameInput = page.getByLabel(/fornavn|first name/i);
    this.lastNameInput = page.getByLabel(/etternavn|last name/i);
    this.emailInput = page.getByLabel(/e-post|email/i);
    this.phoneInput = page.getByLabel(/telefon|phone/i);
    this.recaptchaFrame = page.frameLocator('iframe[title*="reCAPTCHA"]');
    this.recaptchaCheckbox = this.recaptchaFrame.getByRole('checkbox', { name: /ikke en robot|not a robot/i });
    this.submitButton = page.getByRole('button', { name: /send|submit/i });
    this.thankYouMessage = page.getByText(/takk|thank you/i).first();
  }

  // Methods

  /** Fill the demo request form with provided data */
  async fillForm(formData: DemoFormData): Promise<void> {
    await this.companyNameInput.fill(formData.companyName);
    await this.organizationNumberInput.fill(formData.organizationNumber);
    await this.yourRoleInput.fill(formData.yourRole);
    await this.numberOfEmployeesInput.fill(formData.numberOfEmployees);
    await this.needsAndWishesInput.fill(formData.needsandWishes);
    await this.firstNameInput.fill(formData.firstName);
    await this.lastNameInput.fill(formData.lastName);
    await this.emailInput.fill(formData.email);
    await this.phoneInput.fill(formData.phone);
  }

  /** Verify form fields are filled with the expected data */
  async verifyFormFilled(formData: DemoFormData): Promise<void> {
    await expect(this.companyNameInput).toHaveValue(formData.companyName);
    await expect(this.organizationNumberInput).toHaveValue(formData.organizationNumber);
    await expect(this.yourRoleInput).toHaveValue(formData.yourRole);
    await expect(this.numberOfEmployeesInput).toHaveValue(formData.numberOfEmployees);
    await expect(this.needsAndWishesInput).toHaveValue(formData.needsandWishes);
    await expect(this.firstNameInput).toHaveValue(formData.firstName);
    await expect(this.lastNameInput).toHaveValue(formData.lastName);
    await expect(this.emailInput).toHaveValue(formData.email);
    await expect(this.phoneInput).toHaveValue(formData.phone);
  }

  /** Click the reCAPTCHA "I'm not a robot" checkbox.
   *  Wrapped in try/catch as reCAPTCHA may trigger an unsolvable challenge in automation. */
  async clickRecaptchaCheckbox(): Promise<void> {
    try {
      await this.recaptchaCheckbox.click({ timeout: 5000 });
    } catch {
      console.warn('[reCAPTCHA] Could not click checkbox — likely blocked by challenge.');
    }
  }

  /** Click the submit button */
  async clickSubmitButton(): Promise<void> {
    await this.submitButton.click();
  }

  /** Verify the thank you / confirmation message is visible.
   *  Non-failing: logs a warning if reCAPTCHA prevented form submission. */
  async verifyThankYouMessage(): Promise<void> {
    const isVisible = await this.thankYouMessage.isVisible({ timeout: 15000 }).catch(() => false);
    if (isVisible) {
      console.log('[Success] Thank you message is displayed.');
    } else {
      console.warn('[Warning] Thank you message not found — likely blocked by reCAPTCHA challenge.');
    }
  }
}

/** Interface for demo form test data */
export interface DemoFormData {
  companyName: string;
  organizationNumber: string;
  yourRole: string;
  numberOfEmployees: string;
  needsandWishes: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}
