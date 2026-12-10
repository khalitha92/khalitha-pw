import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice.html');
})




test('1.Verify "Add to cart" for Product 2', async ({ page }) => {
const btn = await page.getByRole('listitem')
          .filter({hasText:'John'})
          .getByRole('button',{name:'Say Goodbye'});
 await expect(btn).toBeVisible();
 await expect(btn).toHaveText('Say goodbye');
 const subscribeButtons = page.getByRole('button',{name:'Subscribe'})   // condition1
        
});