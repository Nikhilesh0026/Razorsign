const { test } = require('@playwright/test');

test('print all urls', async ({ page }) => {
  // Login
  await page.goto('https://demorazorsign.practiceleague.com/');
  await page.getByPlaceholder('User Name').fill(process.env.ADMIN_USERNAME);
  await page.getByPlaceholder('Password').fill(process.env.ADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('https://demorazorsign.practiceleague.com/Home');
  await page.waitForTimeout(3000);
  await page.locator("//div[@class='menuIcon']//div//img").click();
  await page.waitForTimeout(3000);
  await page.getByText('Matters', { exact: true }).click();
  await page.waitForTimeout(5000);

 
  // Collect links
  const hrefs = await page.locator('a[href]').evaluateAll(links =>
    links.map(a => a.href)
  );
  const webLinks = [...new Set(hrefs)].filter(h => h.startsWith('https'));

  console.log(`Total URLs: ${webLinks.length}`);

  // Print every URL with its status
 for (const url of webLinks) {
  try {
    const response = await page.request.get(url, { failOnStatusCode: false, timeout: 15000 });
    const status = response.status();
    console.log(`${status >= 400 ? 'BROKEN' : 'OK'} [${status}] ${url}`);
  } catch (err) {
    console.log(`BROKEN [ERROR] ${url} -> ${err.message}`);
  }

  }
});
