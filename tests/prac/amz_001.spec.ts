import {test,expect} from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.amazon.in/');
});
test('az1',async({page})=>{
let img = page.locator('#nav-logo-sprites');
await expect(img).toBeVisible();
});