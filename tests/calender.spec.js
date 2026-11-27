const { test } = require('@playwright/test');

test('calendar test', async ({ page }) => {
  await page.goto('https://practice-automation.com/calendars/');

  let month = 'December';
  let day = '17';

  await page.getByRole('textbox', { name: 'Select or enter a date' }).click();
  await page.locator("//button[contains(@class,'dp-cal-month')]").click();
  await page.getByText(month, { exact: true }).click();
  await page.locator(`//button[text()='${day}']`).click();

  await expect(page.getByRole('textbox', { name: 'Select or enter a date' })).toHaveValue(`${month} ${day}, 2023`);
});