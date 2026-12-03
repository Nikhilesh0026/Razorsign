const { test, expect } = require('@playwright/test');

test('search and read a row in the web table', async ({ page }) => {
  await page.goto('https://demoqa.com/webtables');

//   // Search for a record
// await page.locator('#searchBox').fill('Cierra');
// await page.waitForTimeout(1000); // temporary, for debugging only

// const rows = page.locator('td').filter({ hasText: 'Alden' });
// console.log('Matching rows:', await rows.count());
// console.log(await rows.allTextContents());


// All cells that contain "Alden"
const cells = page.locator('td').filter({ hasText: 'Alden' });
console.log('Matches:', await cells.count());

// Pick the first match
console.log('First match:', await cells.nth(0).textContent());

// Pick the second match
console.log('Second match:', await cells.nth(1).textContent());
});



test('double, right, and dynamic click buttons', async ({ page }) => {
  await page.goto('https://demoqa.com/buttons');

  // Double click
  await page.locator('#doubleClickBtn').dblclick();
  await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');

  // Right click
  await page.locator('#rightClickBtn').click({ button: 'right' });
  await expect(page.locator('#rightClickMessage')).toHaveText('You have done a right click');

  // Dynamic click (a plain "Click Me" button with no ID)
  await page.getByRole('button', { name: 'Click Me', exact: true }).click();
  await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');
});





test('find broken images', async ({ page }) => {
  // 1. Open the page
  await page.goto('https://demoqa.com/broken');

  // 2. Get all images on the page
  const images = page.locator('img');
  const count = await images.count();

  // 3. Check each image
  let brokenCount = 0;
  for (let i = 0; i < count; i++) {
    const img = images.nth(i);
    const width = await img.evaluate(el => el.naturalWidth);

    // Width 0 means the image did not load
    if (width === 0) {
      brokenCount++;
      console.log('Broken image:', await img.getAttribute('src'));
    }
  }

  // 4. Print the total and check that at least one is broken
  console.log('Total images:', count);
  console.log('Broken images:', brokenCount);
  expect(brokenCount).toBeGreaterThan(0);

});




test('upload a file from my folder', async ({ page }) => {
  // 1. Open the page
  await page.goto('https://demoqa.com/upload-download');

  // 2. Set your file path (use your own path)
  const filePath = 'C://Users//nkhetmalis//Desktop//sample.txt';
 await page.waitForTimeout(8000);
  // 3. Upload the file
  await page.locator('#uploadFile').setInputFiles(filePath);

  // 4. Check the file name is shown on the page
  await expect(page.locator('#uploadedFilePath')).toContainText('sample.txt');

const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#downloadButton').click(),
  ]);

  // 3. Save the file to a folder
  await download.saveAs('test-results/' + download.suggestedFilename());
    await page.waitForTimeout(8000);
});


test('dynamic properties', async ({ page }) => {
  await page.goto('https://demoqa.com/dynamic-properties');

  // 1. Button is disabled at first, then enabled after about 5 seconds
  const enableButton = page.locator('#enableAfter');
  await expect(enableButton).toBeDisabled();
  await expect(enableButton).toBeEnabled();

  // 2. Button text color changes after about 5 seconds
  const colorButton = page.locator('#colorChange');
  await expect(colorButton).toHaveClass(/text-danger/);

  // 3. Button appears after about 5 seconds
  await expect(page.locator('#visibleAfter')).toBeVisible();
});

test('New Opage Handels', async ({ page }) => {
  await page.goto('https://demoqa.com/browser-windows');

 const [Newpage] = await Promise.all([
await page.waitForEvent('page'),
await page.locator('#tabButton').click(),

 ])

 await page.waitForTimeout(6000);

});


