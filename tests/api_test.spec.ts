import {test,expect} from '@playwright/test'

test("validate get request",async({request})=>{
const response = await request.get("https://jsonplaceholder.typicode.com/posts/1")
expect(response.status()).toBe(200)
expect(response.statusText()).toBeTruthy

const respdata = await response.json();
expect(respdata.id).toBe(1);
});