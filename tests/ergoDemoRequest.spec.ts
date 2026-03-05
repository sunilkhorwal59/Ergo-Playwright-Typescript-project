import test from '../fixtures/pagesFixtures';
import { DemoFormData } from '../pageObjects/DemoFormPage';
import demoFormData from '../testData/demoFormData.json';

/** Test data loaded from testData/demoFormData.json */
const formData: DemoFormData = demoFormData.demoRequest;

test.describe('Ergo - Request Demo Flow', () => {

  test('should fill and submit the demo request form', async ({ pages }) => {
    // Step 1: Navigate to home page
    await pages.mainPage.navigateToHomePage();

    // Step 2: Accept cookie consent popup
    await pages.mainPage.acceptCookies();

    // Step 3: Click "Bedrift" (Company) in navigation bar
    await pages.mainPage.clickBedriftButton();

    // Step 4: Scroll down and click "Request Demo" button
    await pages.bedriftPage.scrollAndClickRequestDemo();

    // Step 5: Fill the demo request form
    await pages.demoFormPage.fillForm(formData);

    // Step 6: Verify all form fields are correctly filled
    await pages.demoFormPage.verifyFormFilled(formData);

    // Step 7: Click reCAPTCHA "I'm not a robot" checkbox
    await pages.demoFormPage.clickRecaptchaCheckbox();

    // Step 8: Click submit button
    await pages.demoFormPage.clickSubmitButton();

    // Step 9: Verify thank you / confirmation message (non-failing due to reCAPTCHA)
    await pages.demoFormPage.verifyThankYouMessage();
  });
});
