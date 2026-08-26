import {test,expect} from '@playwright/test';
import { Urls } from '../common/Urls';
import { loginObjects } from '../pageObjects/loginObjects';
import { testData } from '../pageObjects/testData';


test("Login optimization for all cases",async({page})=>{
    
    await page.goto(Urls.homePage);
    await page.waitForTimeout(5000);
    const loginbutton=new loginObjects(page);
    const buttonclick=page.locator(loginbutton.buttonclick);
    await  buttonclick.click();
    const signup=page.locator(loginbutton.signups);
    await signup.click();
    await page.waitForTimeout(5000);
    const email=page.locator(loginbutton.email);
    await email.fill(testData.Login.loginemail);
    const password=page.locator(loginbutton.password);
    await password.fill(testData.Login.loginpassword);
    const finallogin=page.locator(loginbutton.finallog);
    await finallogin.click();
    await page.waitForTimeout(5000);
    await expect(page.getByLabel('logeshwaran25082005 account')).toBeVisible();

});
test("empty email and password code Optimization",async({page})=>{
    await page.goto(Urls.homePage);
    await page.waitForTimeout(5000);
    const loginbutton=new loginObjects(page);
    const buttonclick=page.locator(loginbutton.buttonclick);
    await  buttonclick.click();
    const signup=page.locator(loginbutton.signups);
    await signup.click();
    await page.waitForTimeout(5000);
    const finallogin=page.locator(loginbutton.finallog);
    await finallogin.click();
    await expect(page.getByText('Email cannot be blank')).toBeVisible();
    await expect(page.getByText('Make sure you enter a password')).toBeVisible();

});
test("empty email field with correct password optimization",async({page})=>{
    await page.goto(Urls.homePage);
    await page.waitForTimeout(5000);
    const loginbutton=new loginObjects;
    const buttonclick=page.locator(loginbutton.buttonclick);
    await  buttonclick.click();
    const signup=page.locator(loginbutton.signups);
    await signup.click();
    await page.waitForTimeout(5000);
    const loginpassword=new loginObjects(page);
    const pass=page.locator(loginpassword.password);
    await pass.fill(testData.Login.loginpassword);
    const finallogin=page.locator(loginbutton.finallog);
    await finallogin.click();
    await expect(page.getByText('Email cannot be blank')).toBeVisible();
});

test("empty password with valid email credential optimization",async({page})=>{
    await page.goto(Urls.homePage);
    await page.waitForTimeout(5000);
    const loginbutton=new loginObjects;
    const buttonclick=page.locator(loginbutton.buttonclick);
    await  buttonclick.click();
    const signup=page.locator(loginbutton.signups);
    await signup.click();
    await page.waitForTimeout(5000);
    const loginemail=new loginObjects(page);
    const logemail=page.locator(loginemail.email);
    await logemail.fill(testData.Login.loginemail);
    const finallogin=page.locator(loginbutton.finallog);
    await finallogin.click();
    await expect(page.getByText('Make sure you enter a password')).toBeVisible();

});
test("test with invalid email format optimization",async({page})=>{
    await page.goto(Urls.homePage);
    await page.waitForTimeout(5000);
    const loginbutton=new loginObjects;
    const buttonclick=page.locator(loginbutton.buttonclick);
    await  buttonclick.click();
    const signup=page.locator(loginbutton.signups);
    await signup.click();
    const invalidemail=new loginObjects(page);
    const logemail=page.locator(invalidemail.email);
    await logemail.fill(testData.Login.invalidemail);
    const pass=page.locator(invalidemail.password);
    await pass.fill(testData.Login.loginpassword);
    const finallogin=page.locator(loginbutton.finallog);
    await finallogin.click();
    await expect(page.getByText('Double check your email and try again.')).toBeVisible();

});
test("test with correct email and  wrong password field optimization",async({page})=>{
    await page.goto(Urls.homePage);
    await page.waitForTimeout(5000);
    const loginbutton=new loginObjects;
    const buttonclick=page.locator(loginbutton.buttonclick);
    await  buttonclick.click();
    const signup=page.locator(loginbutton.signups);
    await signup.click();
    const invalidpassword=new loginObjects(page);
    const email=page.locator(invalidpassword.email);
    await email.fill(testData.Login.loginemail);
    const password=page.locator(invalidpassword.password);
    await password.fill(testData.Login.invalidpassword);
    const finallogin=page.locator(loginbutton.finallog);
    await finallogin.click();

    await expect(page.getByText("Wrong email or password")).toBeVisible();

});
test("test with invalid credential",async({page})=>{
    await page.goto(Urls.homePage);
    await page.waitForTimeout(5000);
    const loginbutton=new loginObjects;
    const buttonclick=page.locator(loginbutton.buttonclick);
    await  buttonclick.click();
    const signup=page.locator(loginbutton.signups);
    await signup.click();
    const invalid=new loginObjects(page);
    const logemail=page.locator(invalid.email);
    await logemail.fill(testData.Login.nonexist);
    const password=page.locator(invalid.password);
    await password.fill(testData.Login.loginpassword);
    const finallogin=page.locator(loginbutton.finallog);
    await finallogin.click();
    await expect(page.getByText("This email doesn't match any account. Try again")).toBeVisible();

});