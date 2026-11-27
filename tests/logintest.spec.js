import {test, expect} from '@playwright/test';

test('test login page', async({page}) => {
    await page.goto('https://demorazorsign.practiceleague.com/');
    await expect(page).toHaveTitle(/RazorSign/);
    await page.getByPlaceholder('User Name').fill('syadav@practiceleague.com');
    await page.getByPlaceholder('Password').fill('Sep@2026');
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page).toHaveURL('/Home');
});