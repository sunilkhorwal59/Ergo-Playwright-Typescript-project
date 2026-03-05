import test from '../fixtures/pagesFixtures';

test.describe('Ergo Private Health Insurance', () => {

  test('should navigate to private page and verify text', async ({ pages }) => {
    // Step 1: Go to home page (BASE_URL)
    await pages.mainPage.navigateToHomePage();

    // Step 2: Click "Privat" in the navigation bar
    await pages.mainPage.clickPrivatButton();

    // Step 3: Assert "Private health insurance" text on the private page
    await pages.privatePage.verifyPrivateHealthInsuranceText();
  });
});
