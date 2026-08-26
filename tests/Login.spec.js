const {test,expect}=require('@playwright/test');
import { Urls } from '../common/Urls';
test("Login with valid credentialds",async({page})=>{
await page.goto(Urls.homePage);
await page.waitForTimeout(5000);
await page.getByTestId('handle-button').click();
await page.getByTestId('signUp.switchToSignUp').click();
await page.getByRole('textbox', { name: 'Email' }).fill('logeshwaran25082005@gmail.com');
await page.getByRole('textbox', { name: 'Password' }).fill('Logesh@25');
await page.getByTestId('buttonElement').click();
await page.waitForTimeout(5000);
await expect(page.getByLabel('logeshwaran25082005 account')).toBeVisible();

});
test("empty email and password",async({page})=>{
await page.goto("https://www.testing101.net/");
await page.waitForTimeout(5000);
await page.getByTestId('handle-button').click();
await page.getByTestId('signUp.switchToSignUp').click();
await page.getByTestId('buttonElement').click();
await expect(page.getByText('Email cannot be blank')).toBeVisible();
await expect(page.getByText('Make sure you enter a password')).toBeVisible();

});
test("empty email field with correct password",async({page})=>{
await page.goto("https://www.testing101.net/");
await page.waitForTimeout(5000);
await page.getByTestId('handle-button').click();
await page.getByTestId('signUp.switchToSignUp').click();
await page.getByRole('textbox', { name: 'Password' }).fill('Logesh@25');
await page.getByTestId('buttonElement').click();
await expect(page.getByText('Email cannot be blank')).toBeVisible();


});
test("empty password with valid email credential",async({page})=>{
await page.goto("https://www.testing101.net/");
await page.waitForTimeout(5000);
await page.getByTestId('handle-button').click();
await page.getByTestId('signUp.switchToSignUp').click();
await page.getByRole('textbox', { name: 'Email' }).fill('logeshwaran25082005@gmail.com');
await page.getByTestId('buttonElement').click();
await expect(page.getByText('Make sure you enter a password')).toBeVisible();

});
test("test with invalid email format",async({page})=>{
await page.goto("https://www.testing101.net/");
await page.waitForTimeout(5000);
await page.getByTestId('handle-button').click();
await page.getByTestId('signUp.switchToSignUp').click();
await page.getByRole('textbox', { name: 'Email' }).fill('logeshwaran25082005gmail.com');
await page.getByRole('textbox', { name: 'Password' }).fill('Logesh@25');
await page.getByTestId('buttonElement').click();
await expect(page.getByText('Double check your email and try again.')).toBeVisible();

});
test("test with correct email ut wrong password field",async({page})=>{
await page.goto("https://www.testing101.net/");
await page.waitForTimeout(5000);
await page.getByTestId('handle-button').click();
await page.getByTestId('signUp.switchToSignUp').click();
await page.getByRole('textbox', { name: 'Email' }).fill('logeshwaran25082005@gmail.com');
await page.getByRole('textbox', { name: 'Password' }).fill('Logesh@45');
await page.getByTestId('buttonElement').click();
await expect(page.getByText("Wrong email or password")).toBeVisible();

});
test("test with invalid credential",async({page})=>{
await page.goto("https://www.testing101.net/");
await page.waitForTimeout(5000);
await page.getByTestId('handle-button').click();
await page.getByTestId('signUp.switchToSignUp').click();
await page.getByRole('textbox', { name: 'Email' }).fill('logeshwaran@gmail.com');
await page.getByRole('textbox', { name: 'Password' }).fill('Logesh@45');
await page.getByTestId('buttonElement').click();
await expect(page.getByText("This email doesn't match any account. Try again")).toBeVisible();

});
