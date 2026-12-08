import {test,expect} from '@playwright/test'
test("tick check box",async({page})=>{
await page.goto("https://www.amazon.in/");

const continueShopping = page.getByRole("button",{name:"Continue shopping"});
if(await continueShopping.isVisible()){
await continueShopping.click();
}

await page.getByRole('link', {
    name: 'Mobiles',
    exact: true
}).click();

let checkboxes = await page.locator("//ul[@aria-labelledby='p_123-title']/descendant::span[@class='a-size-base a-color-base']");
 const count = await checkboxes.count();
for(let i=0;i<count;i++){
await checkboxes.nth(i).click();
}
});