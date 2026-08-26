const {test,expect}=require('@playwright/test');
import { Urls } from '../common/Urls';
test("Xpath locators",async({page})=>{
test.setTimeout(300000);
await page.goto(Urls.PlaywrightLocators);
await page.waitForTimeout(5000);
await page.locator('xpath=//input[@name="first-name"]').fill("Logeshwaran");
await page.locator("xpath=//input[@name='last-name']").fill('S P');
await page.locator("xpath=//input[@name='email' and @id='input_comp-llcdvbbf2']").fill('logeshwaran2508@gmail.com');
await page.locator("xpath=//input[@name='email' and @id='input_comp-llcdvbbh1']").fill('logeshwaran2508@gmail.com');
await page.locator("xpath=//select").selectOption('Personal');
await page.locator("xpath=//input[@type='checkbox']").click();
await page.locator("xpath=//button[@type='submit']").click();

await page.waitForTimeout(5000);


});