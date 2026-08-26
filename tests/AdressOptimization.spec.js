import {test,expect} from '@playwright/test';
import { Urls } from '../common/Urls';
import { loginObjects } from '../pageObjects/loginObjects';
import { testData } from '../pageObjects/testData';
import { address } from '../pageObjects/address';

test("Add new address optimization",async({page})=>{
    
    await page.goto(Urls.homePage);
    await page.waitForTimeout(5000);
    const loginbutton=new loginObjects(page);
    const buttonclick=page.locator(loginbutton.buttonclick);
    await  buttonclick.click();
    const signup=page.locator(loginbutton.signups);
    await signup.click();
    const email=page.locator(loginbutton.email);
    await email.fill(testData.Login.loginemail);
    const password=page.locator(loginbutton.password);
    await password.fill(testData.Login.loginpassword);
    const finallogin=page.locator(loginbutton.finallog);
    await finallogin.click();
    await page.waitForTimeout(5000);
    await expect(page.getByLabel('logeshwaran25082005 account')).toBeVisible();

    const addressfield=new address(page);
    const account=page.locator(addressfield.accountbutton);
    await account.click();
    const myaddress=page.locator(addressfield.address);
    await myaddress.click();
    const addadress=page.frameLocator(addressfield.iframelocator).locator(addressfield.buttonAddAddress);
    await addadress.click();
    const iframeadress=page.frameLocator(addressfield.newadress);
    const fname=iframeadress.locator(addressfield.firstname);
    await fname.fill(testData.customer.Firstname);
    const lname=iframeadress.locator(addressfield.lastname);
    await lname.fill(testData.customer.Lastname);
    const company=iframeadress.locator(addressfield.company);
    await company.fill(testData.customer.company);
    const add1=iframeadress.locator(addressfield.addressline1);
    await add1.fill(testData.deliver.addressline);
    const add2=iframeadress.locator(addressfield.addressline2);
    await add2.fill(testData.deliver.addressline2);
    const city=iframeadress.locator(addressfield.city);
    await city.fill(testData.deliver.cityline);
    const dropdowncountry=iframeadress.locator(addressfield.country);
    await dropdowncountry.click();
    const dropdownselectcountry=iframeadress.locator(addressfield.selectcountry);
    await dropdownselectcountry.click();
    const dropdownregion=iframeadress.locator(addressfield.region);
    await dropdownregion.click();
    const dropdownselectregion=iframeadress.locator(addressfield.regionselect);
    await dropdownselectregion.click();
    const zipcode=iframeadress.locator(addressfield.zipcode);
    await zipcode.fill(testData.deliver.postals);
    const phone=iframeadress.locator(addressfield.phone);
    await phone.fill(testData.customer.Phone);
    const buttonsubmit=iframeadress.locator(addressfield.submit);
    await buttonsubmit.click();
    const checkaddress=page.frameLocator(addressfield.iframelocator).locator(addressfield.verify);
    await expect(checkaddress).toHaveText(`
        Logeshwaran S P
        spld family
        40 SMK Nagar, dusi
        kanchipuram, Puducherry 631702
        India
        6369765477
    `);

});