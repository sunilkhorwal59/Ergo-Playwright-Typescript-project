# Playwright E2E Test Automation Framework

An end-to-end test automation framework built with **Playwright** and **TypeScript** for testing the [ERGO Forsikring](https://www.ergo.no/) web application (Norwegian insurance provider).

---

## Table of Contents

- [What This Framework Does](#what-this-framework-does)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation (Step by Step)](#installation-step-by-step)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [How the Framework Works](#how-the-framework-works)
- [Page Object Model (POM)](#page-object-model-pom)
- [Fixtures — Dependency Injection](#fixtures--dependency-injection)
- [Environment Configuration](#environment-configuration)
- [Test Data Management](#test-data-management)
- [Global Setup and Teardown](#global-setup-and-teardown)
- [CI/CD Pipeline (Azure DevOps)](#cicd-pipeline-azure-devops)
- [Writing New Tests (Step-by-Step Guide)](#writing-new-tests-step-by-step-guide)
- [npm Scripts Reference](#npm-scripts-reference)
- [Troubleshooting](#troubleshooting)
- [Key Design Decisions](#key-design-decisions)

---

## What This Framework Does

This framework automates browser-based testing of the ERGO Forsikring website. It currently includes:

- **Demo Request Form Test** — Navigates to the company page, fills out a 9-field demo request form, verifies all fields, and submits it.
- **Private Health Insurance Test** — Navigates to the private insurance page and verifies the page heading text.

The framework is designed to be **easily extended** — you add new page objects, register them in fixtures, and write test specs.

---

## Tech Stack

| Tool | Version | What It Does |
|---|---|---|
| [Playwright](https://playwright.dev/) | 1.58+ | Opens a real browser and interacts with the website (clicks, fills forms, asserts text) |
| [TypeScript](https://www.typescriptlang.org/) | ES2022 | Adds type safety to JavaScript — catches bugs before you run anything |
| [Node.js](https://nodejs.org/) | 20.x | The JavaScript runtime that executes everything |
| [dotenv](https://www.npmjs.com/package/dotenv) | 17.x | Reads `.env` files and loads variables (like URLs) into the app |
| [cross-env](https://www.npmjs.com/package/cross-env) | 10.x | Makes environment variables work the same on Windows, macOS, and Linux |
| [Azure DevOps](https://azure.microsoft.com/en-us/products/devops) | — | CI/CD pipeline — runs tests automatically on code push |

---

## Prerequisites

Before you start, make sure you have these installed on your machine:

| Requirement | How to Check | Download |
|---|---|---|
| **Node.js** 20.x or later | Run `node --version` in terminal | [nodejs.org](https://nodejs.org/) |
| **npm** 9.x or later | Run `npm --version` in terminal | Comes with Node.js |
| **Git** | Run `git --version` in terminal | [git-scm.com](https://git-scm.com/) |

> **Tip:** If you're on Windows, use PowerShell or VS Code's integrated terminal.

---

## Installation (Step by Step)

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd PlaywrightProjectDemo
```

### 2. Install Node.js Dependencies

This reads `package.json` and installs all required libraries into the `node_modules/` folder:

```bash
npm ci
```

> `npm ci` (clean install) is preferred over `npm install` because it installs **exact** versions from `package-lock.json`, ensuring everyone gets identical dependencies.

### 3. Install Playwright Browser

Playwright needs a real browser binary to run tests. This downloads Chromium:

```bash
npx playwright install --with-deps chromium
```

> `--with-deps` also installs OS-level libraries (fonts, codecs) that Chromium needs. On Windows this is usually not required, but it ensures compatibility on CI/Linux.

### 4. Verify Installation

Run the tests to confirm everything works:

```bash
npm test
```

You should see output like:

```
Global Setup
  Environment : dev
  Base URL    : https://www.ergo.no/
  Health check: OK (200)

Running 2 tests using 2 workers
  2 passed (15s)
```

---

## Running Tests

### Quick Commands

| Command | What It Does |
|---|---|
| `npm test` | Run all tests (default: dev environment, headless) |
| `npm run test:dev` | Run all tests against **dev** environment |
| `npm run test:test` | Run all tests against **test** environment |
| `npm run test:headed` | Run with **browser visible** (great for debugging) |
| `npm run test:chromium` | Run only the Chromium project |
| `npm run test:ci` | Run in CI mode (retries failed tests, single worker) |
| `npm run report` | Open the last HTML test report in your browser |

### Run a Specific Test File

```bash
# Run only the demo request test
npx playwright test tests/ergoDemoRequest.spec.ts

# Run it with the browser visible
npx playwright test tests/ergoDemoRequest.spec.ts --headed
```

### Run with a Specific Environment

```bash
# On Windows (uses cross-env for compatibility)
npx cross-env ENV=test npx playwright test

# On macOS / Linux
ENV=test npx playwright test
```

### View the HTML Report

After running tests, Playwright generates an interactive HTML report:

```bash
npm run report
```

This opens a browser with detailed results, including screenshots and traces for failed tests.

---

## Project Structure

```
PlaywrightProjectDemo/
│
├── config/                          # ── Environment Configuration ──
│   ├── .env.dev                     # Variables for dev (BASE_URL, credentials)
│   ├── .env.test                    # Variables for test environment
│   └── environment.ts               # Loads the correct .env file, exports typed config
│
├── fixtures/                        # ── Dependency Injection ──
│   └── pagesFixtures.ts             # Creates page objects and injects them into tests
│
├── pageObjects/                     # ── Page Object Model (POM) ──
│   ├── BasePage.ts                  # Base class — shared helpers (navigateTo, safeClick, etc.)
│   ├── MainPage.ts                  # Home page — navigation, cookie consent
│   ├── BedriftPage.ts               # Company page — "Request Demo" button
│   ├── DemoFormPage.ts              # Demo form — fill, verify, submit (9 fields)
│   └── PrivatePage.ts               # Private insurance — heading verification
│
├── testData/                        # ── Test Data (External) ──
│   └── demoFormData.json            # Form values used by DemoFormPage (typed via interface)
│
├── tests/                           # ── Test Specs ──
│   ├── ergoDemoRequest.spec.ts      # E2E: navigate → fill form → verify → submit
│   └── ergoPrivateHealth.spec.ts    # E2E: navigate → verify heading
│
├── utils/                           # ── Reusable Utilities ──
│   ├── dataGenerator.ts             # Random email, phone, string generators
│   ├── dateHelper.ts                # Date formatting (DD/MM/YYYY, future dates)
│   └── fileHelper.ts                # Read/write JSON files
│
├── global-setup.ts                  # Runs ONCE before all tests (health check)
├── global-teardown.ts               # Runs ONCE after all tests (cleanup)
├── playwright.config.ts             # Playwright settings (timeouts, browsers, reporters)
├── tsconfig.json                    # TypeScript compiler settings (strict mode)
├── azure-pipelines.yml              # CI/CD pipeline definition for Azure DevOps
├── package.json                     # Dependencies and npm scripts
└── package-lock.json                # Locked dependency versions (auto-generated)
```

---

## How the Framework Works

Here's what happens when you run `npm test`:

```
npm test
   │
   ▼
┌──────────────────────────────────────────────────────────┐
│  1. playwright.config.ts loads                           │
│     → Calls loadEnvFile() to read config/.env.dev        │
│     → Gets baseURL, timeouts, browser settings           │
├──────────────────────────────────────────────────────────┤
│  2. Global Setup (global-setup.ts) runs                  │
│     → Logs environment info                              │
│     → Health check: fetches baseURL to verify site is up │
│     → If site is down → tests abort immediately          │
├──────────────────────────────────────────────────────────┤
│  3. Playwright creates browser instances                 │
│     → Launches Chromium (headless by default)            │
│     → Creates a new page (tab) for each test             │
├──────────────────────────────────────────────────────────┤
│  4. Fixtures (pagesFixtures.ts) inject page objects      │
│     → Creates MainPage, BedriftPage, DemoFormPage, etc.  │
│     → Passes them to the test as `{ pages }`             │
├──────────────────────────────────────────────────────────┤
│  5. Test specs run                                       │
│     → Call page object methods (navigateTo, fillForm)    │
│     → NO raw selectors in test files                     │
│     → Assertions verify expected behavior                │
├──────────────────────────────────────────────────────────┤
│  6. Global Teardown (global-teardown.ts) runs            │
│     → Cleanup tasks (placeholder for DB/token cleanup)   │
├──────────────────────────────────────────────────────────┤
│  7. Reports generated                                    │
│     → HTML report in playwright-report/                  │
│     → JUnit XML in test-results/ (for CI)                │
└──────────────────────────────────────────────────────────┘
```

---

## Page Object Model (POM)

The **Page Object Model** is a design pattern where each web page gets its own class. This keeps tests clean and locators in one place.

### Why POM?

| Without POM (bad) | With POM (good) |
|---|---|
| Selectors scattered across test files | Selectors defined once in the page class |
| Changing a selector → update every test | Changing a selector → update one file |
| Tests are hard to read | Tests read like user stories |

### Class Hierarchy

```
BasePage (shared helpers)
   │
   ├── MainPage         → navigateToHomePage(), acceptCookies(), clickBedriftButton()
   ├── BedriftPage       → scrollAndClickRequestDemo()
   ├── DemoFormPage      → fillForm(), verifyFormFilled(), clickSubmitButton()
   └── PrivatePage       → verifyPrivateHealthInsuranceText()
```

### BasePage — What It Provides

Every page object extends `BasePage`, which gives you these helpers for free:

| Method | What It Does |
|---|---|
| `navigateTo(path)` | Navigate to a URL relative to `baseURL` |
| `waitForPageLoad()` | Wait until the page is fully loaded |
| `scrollTo(locator)` | Scroll an element into view |
| `waitForVisible(locator)` | Wait until an element is visible |
| `safeClick(locator)` | Wait → scroll → click (with retry) |
| `getTitle()` | Get the page title |
| `getCurrentUrl()` | Get the current URL |
| `takeScreenshot(name)` | Save a full-page screenshot |

### Example: How DemoFormPage Works

```typescript
// pageObjects/DemoFormPage.ts

export default class DemoFormPage extends BasePage {
  // 1. Define locators as readonly properties (set once, never change)
  readonly companyNameInput: Locator;
  readonly emailInput: Locator;

  constructor(page: Page) {
    super(page);
    // 2. Initialize locators using Playwright's built-in selectors
    this.companyNameInput = page.getByLabel(/bedriftens navn|company name/i);
    this.emailInput = page.getByLabel(/e-post|email/i);
  }

  // 3. Methods that use the locators
  async fillForm(data: DemoFormData): Promise<void> {
    await this.companyNameInput.fill(data.companyName);
    await this.emailInput.fill(data.email);
  }
}
```

---

## Fixtures — Dependency Injection

Instead of manually creating page objects in every test, **fixtures** create them for you:

```typescript
// What happens behind the scenes (fixtures/pagesFixtures.ts):
pages: async ({ page }, use) => {
  await use({
    mainPage: new MainPage(page),
    bedriftPage: new BedriftPage(page),
    demoFormPage: new DemoFormPage(page),
    privatePage: new PrivatePage(page),
  });
}
```

In your test, you just destructure `{ pages }` — everything is ready:

```typescript
test('my test', async ({ pages }) => {
  await pages.mainPage.navigateToHomePage();       // pages are pre-created
  await pages.demoFormPage.fillForm(formData);     // no manual setup needed
});
```

---

## Environment Configuration

The framework supports multiple environments. Each environment has its own `.env` file with different URLs and settings.

### Available Environments

| File | Environment | Base URL |
|---|---|---|
| `config/.env.dev` | Development (default) | `https://www.ergo.no/` |
| `config/.env.test` | Test / QA | `https://test.ergo.no/` |

### What's Inside a `.env` File

```env
# config/.env.dev
ENV=dev
BASE_URL=https://www.ergo.no/
PRIVATE_BASE_URL=https://www.ergo.no/privat/helseforsikring
USERNAME=testuser
PASSWORD=testpass
```

### How Environment Switching Works

```
ENV=test npm test
     │
     ▼
loadEnvFile()  →  reads config/.env.test
     │
     ▼
getEnvConfig() →  { env: 'test', baseURL: 'https://test.ergo.no/' }
     │
     ▼
playwright.config.ts uses baseURL → all tests run against test.ergo.no
```

### Adding a New Environment

1. Create the file: `config/.env.newenv`
2. Add the environment name to the type in `config/environment.ts`:
   ```typescript
   export type Environment = 'dev' | 'test' | 'newenv';
   ```
3. Add an npm script in `package.json`:
   ```json
   "test:newenv": "cross-env ENV=newenv npx playwright test"
   ```

---

## Test Data Management

Test data is stored in **external JSON files** (not hardcoded in tests) and validated with TypeScript interfaces.

### JSON Data File

```json
// testData/demoFormData.json
{
  "demoRequest": {
    "companyName": "Test Bedrift AS",
    "organizationNumber": "123456789",
    "firstName": "Johan",
    "email": "johan.hansen@testcompany.no"
  }
}
```

### TypeScript Interface

```typescript
// Defined in pageObjects/DemoFormPage.ts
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
```

### Usage in Tests

```typescript
import { DemoFormData } from '../pageObjects/DemoFormPage';
import demoFormData from '../testData/demoFormData.json';

const formData: DemoFormData = demoFormData.demoRequest;  // Type-checked!
await pages.demoFormPage.fillForm(formData);
```

> **Why?** If you add a field to the JSON but forget the interface (or vice versa), TypeScript will show a compile error immediately — before you even run the test.

---

## Global Setup and Teardown

### Global Setup (`global-setup.ts`)

Runs **once** before any test starts. Currently performs:

- Logs environment info (name, URL, workers, projects)
- **Health check** — fetches the `baseURL` to verify the site is reachable
- If the site is down, tests abort immediately (saves time on CI)

### Global Teardown (`global-teardown.ts`)

Runs **once** after all tests finish. Currently a placeholder for:

- Deleting test data from databases
- Revoking authentication tokens
- Closing external connections
- Sending notifications (Slack, email, etc.)

---

## CI/CD Pipeline (Azure DevOps)

The file `azure-pipelines.yml` defines an automated pipeline that runs tests on every push.

### What the Pipeline Does

| Stage | Steps |
|---|---|
| **Setup** | Install Node.js → Cache `node_modules` → `npm ci` → Install Chromium |
| **Test** | Run Playwright tests → Publish JUnit results → Upload HTML report → Upload screenshots on failure |

### Pipeline Features

- **Environment selector** — Choose `dev` or `test` when running manually
- **Auto-trigger** on push/PR to `main` and `develop` branches
- **Caching** — `node_modules` are cached for faster subsequent builds
- **JUnit XML** — Results appear in the Azure DevOps **Tests** tab
- **HTML report** — Downloadable as a pipeline artifact
- **Failure artifacts** — Screenshots, videos, and traces uploaded when tests fail

### How to Set Up the Pipeline

1. Push this code to an Azure DevOps repository
2. Go to **Pipelines → New Pipeline → Azure Repos Git**
3. Select your repository — it auto-detects `azure-pipelines.yml`
4. Click **Run** — choose the target environment from the dropdown

---

## Writing New Tests (Step-by-Step Guide)

Here's how to add a completely new test from scratch.

### Step 1: Create a Page Object

Create a new file in `pageObjects/` that extends `BasePage`:

```typescript
// pageObjects/ContactPage.ts
import { Locator, Page, expect } from '@playwright/test';
import BasePage from './BasePage';

export default class ContactPage extends BasePage {
  // Define locators as readonly (they never change after construction)
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.getByLabel('Name');
    this.emailInput = page.getByLabel('Email');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.successMessage = page.getByText('Thank you');
  }

  /** Fill the contact form */
  async fillForm(name: string, email: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
  }

  /** Submit and verify success */
  async submitAndVerify(): Promise<void> {
    await this.submitButton.click();
    await expect(this.successMessage).toBeVisible();
  }
}
```

### Step 2: Register It in Fixtures

Open `fixtures/pagesFixtures.ts` and add the new page:

```typescript
import ContactPage from "../pageObjects/ContactPage";

export type Pages = {
  mainPage: MainPage;
  privatePage: PrivatePage;
  bedriftPage: BedriftPage;
  demoFormPage: DemoFormPage;
  contactPage: ContactPage;              // ← Add this
};

// Inside the extend block, add:
contactPage: new ContactPage(page)       // ← Add this
```

### Step 3: Write the Test Spec

Create a new file in `tests/`:

```typescript
// tests/contactForm.spec.ts
import test from '../fixtures/pagesFixtures';

test.describe('Contact Form', () => {

  test('should submit the contact form successfully', async ({ pages }) => {
    // Step 1: Navigate to home page
    await pages.mainPage.navigateToHomePage();

    // Step 2: Accept cookies
    await pages.mainPage.acceptCookies();

    // Step 3: Fill contact form
    await pages.contactPage.fillForm('Johan Hansen', 'johan@test.no');

    // Step 4: Submit and verify
    await pages.contactPage.submitAndVerify();
  });
});
```

### Step 4: Run Your New Test

```bash
npx playwright test tests/contactForm.spec.ts --headed
```

---

## npm Scripts Reference

All scripts are defined in `package.json`:

| Script | Command | Description |
|---|---|---|
| `npm test` | `npx playwright test` | Run all tests (default env) |
| `npm run test:dev` | `cross-env ENV=dev npx playwright test` | Run against dev environment |
| `npm run test:test` | `cross-env ENV=test npx playwright test` | Run against test environment |
| `npm run test:headed` | `npx playwright test --headed` | Run with browser visible |
| `npm run test:chromium` | `npx playwright test --project=chromium` | Run Chromium only |
| `npm run test:ci` | `cross-env CI=true npx playwright test` | CI mode (retries, JUnit report) |
| `npm run report` | `npx playwright show-report` | Open HTML report in browser |

---

## Troubleshooting

### Tests fail with "Target site unreachable"

The global setup health check couldn't reach the website. Check:
- Is the URL in your `.env` file correct?
- Are you connected to the internet / VPN?
- Is the target site actually up?

### "ENV file not found" error

You're trying to use an environment that doesn't have a `.env` file:
```bash
# Check which .env files exist
ls config/.env.*
```

### Browser doesn't open with `--headed`

Make sure Playwright browsers are installed:
```bash
npx playwright install --with-deps chromium
```

### Tests pass locally but fail on CI

- CI runs in **headless** mode with a single worker — timing issues may surface
- Check the CI retries setting: `retries: process.env.CI ? 2 : 0`
- Download the HTML report artifact from the pipeline for detailed debugging

### reCAPTCHA warning in test output

```
[Warning] Thank you message not found — likely blocked by reCAPTCHA challenge.
```

This is expected. The demo form has a real reCAPTCHA that can't be solved in automation. The test intentionally handles this gracefully — it logs a warning but **does not fail**.

---

## Key Design Decisions

| Decision | Why |
|---|---|
| **Page Object Model with BasePage** | Locators in one place, shared helpers, tests stay clean |
| **Fixture-based dependency injection** | Playwright-native pattern — cleaner than manual `new Page()` in every test |
| **Per-environment `.env` files** | No hardcoded URLs, easy to switch, CI just sets `ENV=test` |
| **Typed test data (interface + JSON)** | Compile-time validation catches mismatches before runtime |
| **Global setup health check** | Fail fast if site is down — don't waste 5 minutes of CI time |
| **`cross-env` for npm scripts** | `ENV=dev` works on macOS/Linux but breaks on Windows — cross-env fixes this |
| **JUnit + HTML reporters on CI** | JUnit integrates with Azure DevOps Tests tab, HTML gives detailed drill-down |
| **Non-failing reCAPTCHA handling** | Real reCAPTCHA can't be solved by automation — test degrades gracefully |
| **`readonly` locators in constructor** | Flat, simple, no unnecessary getter abstractions |
| **TypeScript strict mode** | Catches unused variables, missing returns, implicit `any` — higher code quality |
