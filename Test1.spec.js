const { test } = require('@playwright/test');

test('launch Automation Practice page', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.close();
});
