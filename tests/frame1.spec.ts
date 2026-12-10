import {test,expect} from '@playwright/test'

test.beforeEach(async({page})=>{
await page.goto('https://ui.vision/demo/webtest/frames/')
});

test('test1',async({page})=>{
 let frame1 =  await page.frameLocator('frame[src="frame_1.html"]')
 let tbox = await frame1.locator('input[name="mytext1"]')
 await tbox.fill('Welcome')
 await expect(tbox).toHaveValue("Welcome")
});

test('test2',async({page})=>{
 let frame2 =  await page.frameLocator('frame[src="frame_2.html"]')
 let tbox = await frame2.locator('input[name="mytext2"]')
 await tbox.fill('Suneel')
 await expect(tbox).toHaveValue('Suneel');
});

test('test3',async({page})=>{
 let frame1 =  await page.frameLocator('frame[src="frame_3.html"]')
 let gform = await frame1.frameLocator('iframe');
 await gform.getByRole('radio',{name:'Hi, I am the UI.Vision IDE'}).click();
 await gform.getByRole('checkbox',{name:'Form Autofilling'}).check();
 await gform.getByRole('button',{name:'Next'}).click();
 await gform.getByRole('textbox',{name:'Enter a short text'}).fill('We are here');
 await expect(gform.getByRole('textbox',{name:'Enter a short text'})).toHaveValue('We are here');
 await gform.getByRole('textbox',{name:'Enter a long answer'}).fill('We are able to access all element in child frame');
 await expect(gform.getByRole('textbox',{name:'Enter a long answer'})).toHaveValue('We are able to access all element in child frame');
 await gform.getByRole('button',{name:'Submit'}).click();
 await expect
})