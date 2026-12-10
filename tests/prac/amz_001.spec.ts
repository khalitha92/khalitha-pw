import {test,expect} from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.amazon.in/');
});
test('az1',async({page})=>{
let img = page.locator('#nav-logo-sprites');
await expect(img).toBeVisible();
});

test('az2',async({page})=>{
let srch = page.locator("//input[@id='twotabsearchtextbox']");
await srch.fill('Laptop');
let sbtn = page.locator("//input[@id='nav-search-submit-button']");
await sbtn.click();
await expect(page).toHaveURL(/laptop/i);
});