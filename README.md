# QA Tech Test: Playwright Checkout Automation

End-to-end test that automates the checkout flow on [SauceDemo](https://www.saucedemo.com/) using [Playwright](https://playwright.dev/) with JavaScript.

## Test Scenario

1. Log in with a valid user (`standard_user`).
2. Add the first product to the cart and verify the cart badge shows `1`.
3. Open the cart and verify the item name, price, and quantity.
4. Proceed to checkout and verify the page title **Checkout: Your Information**.

## Tech Stack

- Node.js v24 (LTS also works)
- Playwright Test 1.66.1
- Chromium

## Project Structure

```
QA-Tech-Test/
├── playwright.config.js        # Playwright configuration
├── package.json                # Dependencies and scripts
├── tests/
│   └── checkout-flow.spec.js   # Checkout flow test
└── README.md
```

## Quick Start

```bash
git clone https://github.com/Edward-NA/QA-Tech-Test.git
cd QA-Tech-Test
npm install
npx playwright install chromium
npx playwright test --headed
npx playwright show-report
```

## How to Verify the Test (Step by Step)

### Step 1: Install Node.js

1. Download the LTS version from [nodejs.org](https://nodejs.org/).
2. Install it and keep the default options.
3. Check the installation. Open a terminal (Command Prompt, PowerShell, or Terminal on macOS/Linux) and run:

   ```bash
   node -v
   npm -v
   ```

   Both commands should print a version number.

### Step 2: Download the Project

Clone the repository:

```bash
git clone https://github.com/Edward-NA/QA-Tech-Test.git
```

Or download it as a ZIP from the green **Code** button on GitHub, then extract it.

### Step 3: Open the Project Folder

```bash
cd QA-Tech-Test
```

### Step 4: Install Dependencies

```bash
npm install
```

This installs `@playwright/test` as defined in `package.json`.

### Step 5: Install the Browser

```bash
npx playwright install chromium
```

Playwright downloads the Chromium browser it uses for the test.

### Step 6: Run the Test

To see the browser while the test runs:

```bash
npx playwright test --headed
```

To run without a visible browser:

```bash
npx playwright test
```

A successful run ends with:

```
1 passed
```

### Step 7: Open the Report

```bash
npx playwright show-report
```

The HTML report opens at `http://localhost:9323`. Click the test **checkout-flow** to see:

- Each step with its status and duration
- Screenshots of the checkout page
- The trace file, which can be opened to replay the test

Press **Ctrl+C** in the terminal to stop the report server.

### Step 8: View the Trace (Optional)

```bash
npx playwright show-trace test-results/<folder-name>/trace.zip
```

Replace `<folder-name>` with the folder that appears in `test-results`. The trace viewer shows a timeline of every action and a screenshot for each step.

## Using Different Credentials

Set the environment variables before running:

```bash
SAUCE_USERNAME=standard_user SAUCE_PASSWORD=secret_sauce npx playwright test
```

On Windows Command Prompt, set them first:

```cmd
set SAUCE_USERNAME=standard_user
set SAUCE_PASSWORD=secret_sauce
npx playwright test
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `npx` or `node` not recognized | Reinstall Node.js and restart the terminal. |
| Browser not found | Run `npx playwright install chromium` again. |
| Test fails at login | Check that the site is reachable at https://www.saucedemo.com/. |
| Port 9323 already in use | Stop the other report server with Ctrl+C, then try again. |

## Test Result

| Test | Browser | Result | Duration |
|------|---------|--------|----------|
| login, add product, verify cart, and proceed to checkout | Chromium | Passed | ~2–4 s |

### Test Steps

All 16 steps passed. Each step is listed with its duration:

![Test steps in the Playwright report](docs/report-steps.png)

### Screenshots and Trace

The screenshot of the checkout page and the recorded trace are attached to the test result:

![Screenshots and traces in the Playwright report](docs/report-screenshots-traces.png)
