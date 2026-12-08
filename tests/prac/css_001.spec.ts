import {test,expect} from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
});
test('css1',async({page})=>{
//await page.goto('https://demowebshop.tricentis.com/');
await expect(page).toHaveURL(/tricentis/)
});

test('css3',async({page})=>{
    let logo =  page.locator("[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();
    });

test('css2',async({page})=>{
let productors_1 = page.locator("[href*='computer']")
let pcount = await productors_1.count();
await expect(pcount).toBeGreaterThan(1);
});

test('css4',async({page})=>{
let prods =  page.locator('.product-title')
let prcount = await prods.count();
for(let i=0;i<prcount;i++){
    console.log(await prods.nth(i).innerText());
}
    });

      // Test 4: Print Product Details
  test('Test 4: Print Product Details', async ({ page }) => {
    const products = page.locator('h2 > a[href*="computer"]');

    console.log("First Product:", await products.first().textContent());
    console.log("Second Product:", await products.nth(2).textContent());
    console.log("First Product:", await products.last().textContent());


  });

 test('test6',async({page})=>{
let prod2 = page.locator('h2 > a[href^="/build"]');
let prod2ct = await prod2.count();
expect(prod2ct).toBeGreaterThan(1);

         });

                  test('test7',async({page})=>{
let regln = page.locator('a[href="/register"]');

await expect(regln).toBeVisible();

         });
                test('test8',async({page})=>{
let stext = await page.locator('.follow-us ul li:last-child').innerText();
await expect(stext).toBe('Google+');



         });