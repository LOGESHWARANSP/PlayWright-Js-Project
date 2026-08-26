const {test,expect}=require('@playwright/test');
import { Urls } from '../common/Urls';
test("add address",async({page})=>{
await page.goto(Urls.homePage);
await page.waitForTimeout(5000);
await page.getByTestId('handle-button').click();
await page.getByTestId('signUp.switchToSignUp').click();
await page.getByRole('textbox', { name: 'Email' }).fill('logeshwaran25082005@gmail.com');
await page.getByRole('textbox', { name: 'Password' }).fill('Logesh@25');
await page.getByTestId('buttonElement').click();
await page.waitForTimeout(5000);
await expect(page.getByLabel('logeshwaran25082005 account')).toBeVisible();

await page.getByTestId('handle-button').click();
await page.getByRole('menuitem', { name: 'My Addresses' }).click();
await page.frameLocator('iframe[title="My Addresses"]').getByRole('button', { name: 'Add New Address' }).click();
const frame=await page.frameLocator('//html/body/div[1]/div/div[4]/iframe');
await frame.getByLabel('First name').fill('Logeshwaran');
await frame.getByLabel('Last name').fill('S P');
await frame.getByLabel('Company name').fill('Testing software company');
await frame.getByLabel('Address',{exact:true}).fill('india');
await frame.getByLabel('Address - line').fill('40 SMk Nagar');
await frame.getByLabel('City').fill('Chennai');
await frame.getByRole('img').nth(1).click();
await frame.getByText('India');
await frame.getByRole('img').nth(2).click();
await frame.getByText('Tamil Nadu')
await frame.getByRole('textbox', { name: 'Zip / Postal code' }).fill('631702');
await frame.getByRole('textbox', { name: 'Phone' }).fill('6369765477');
await frame.getByRole('button', { name: 'Add Address and close dialog' }).click();

await page.pause();


});