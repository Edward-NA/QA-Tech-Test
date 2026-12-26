# QA Tech Test: Playwright Checkout Automation

End-to-end test for the checkout flow on [SauceDemo](https://www.saucedemo.com/), built with [Playwright](https://playwright.dev/) and JavaScript.

## Test Scenario

1. Log in as `standard_user`.
2. Add the first product to the cart and verify the badge shows `1`.
3. Open the cart and verify the item name, price, and quantity.
4. Proceed to checkout and verify the page title **Checkout: Your Information**.

## Requirements

- Node.js (LTS)

## How to Run

```bash
git clone https://github.com/Edward-NA/QA-Tech-Test.git
cd QA-Tech-Test
npm install
npx playwright install chromium
npx playwright test --headed
```

A successful run ends with `1 passed`.

## View the Report

```bash
npx playwright show-report
```

Click **checkout-flow** to see each step, its screenshots, and its trace. Press **Ctrl+C** to stop the report server.

## Result

| Test | Browser | Result | Duration |
|------|---------|--------|----------|
| login, add product, verify cart, and proceed to checkout | Chromium | Passed | ~2–4 s |

### Test Steps

All 16 steps passed. Each step is listed with its duration:

![Test steps in the Playwright report](report-steps.png)

### Screenshots and Trace

The screenshot of the checkout page and the recorded trace are attached to the test result:

![Screenshots and traces in the Playwright report](report-screenshots-traces.png)
