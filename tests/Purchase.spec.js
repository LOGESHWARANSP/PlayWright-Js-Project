const {test,expect}=require('@playwright/test');
import { Urls } from '../common/Urls';
test("End to End purchase for single product",async({page})=>{
    test.setTimeout(50000);

await page.goto(Urls.pageAllProducts);
await page.waitForTimeout(5000);
await page.getByRole('link', { name: 'Sorting' }).click();
await page.waitForTimeout(5000);
await page.getByRole('group', { name: 'Americano gallery' }).getByLabel('Add to Cart').click();
await page.getByRole('button', { name: 'View Cart' }).click();
await page.getByRole('link', { name: 'Checkout' }).click();
await page.getByRole('textbox', { name: 'Email' }).fill("logeshwaran25082005@gmail.com");
await page.getByRole('textbox', { name: 'First name' }).fill("Logeshwaran");
await page.getByRole('textbox', { name: 'Last name' }).fill("S P");
await page.getByRole('textbox', { name: 'Phone' }).fill("6369765477");
await page.getByRole('combobox', { name: 'Country/Region' }).click();
await page.getByText('India', { exact: true }).click();
await page.getByRole('combobox', { name: 'Address' }).fill('40 SMk Nagar');
await page.getByRole('textbox', { name: 'City' }).fill('kanchipuram');
await page.getByRole('combobox', { name: 'Region', exact: true }).click();
await page.getByText('Tamil Nadu').click();
await page.getByRole('textbox', { name: 'Zip / Postal code' }).fill('631702');
await page.getByRole('button', { name: 'Continue' }).click();
await page.getByRole('button', { name: 'Continue' }).click();
await page.getByRole('button', { name: 'Place Order & Pay' }).click();
await page.waitForTimeout(5000);
await expect(page.getByText("You'll receive a confirmation email soon")).toBeVisible();


});