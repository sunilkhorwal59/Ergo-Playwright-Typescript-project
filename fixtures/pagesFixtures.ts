import {test as baseTest} from '@playwright/test';
import MainPage from "../pageObjects/MainPage";
import PrivatePage from "../pageObjects/PrivatePage";
import BedriftPage from "../pageObjects/BedriftPage";
import DemoFormPage from "../pageObjects/DemoFormPage";

export type pageWrappers = {
    pages : Pages 
};

export type Pages = {
    mainPage: MainPage;
    privatePage: PrivatePage;
    bedriftPage: BedriftPage;
    demoFormPage: DemoFormPage;
};

const test = baseTest.extend<pageWrappers>({
    pages: async ({ page }, use) => {
        await use({
            mainPage: new MainPage(page),
            privatePage: new PrivatePage(page),
            bedriftPage: new BedriftPage(page),
            demoFormPage: new DemoFormPage(page)
        });
    }
});

export default test;
export const expect = test.expect;