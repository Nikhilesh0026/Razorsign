import {test,expect} from '@playwright/test';

test('input field', async ({ page }) => {
    await page.goto('https://qaplayground.com/practice/input-fields');

    await page.waitForLoadState('load');

  //  await page.waitForEvent('page');


    await page.wait
});