import {test,expect} from '@playwright/test';
import { Urls } from '../common/Urls';
import { PurchasePLP } from '../pageObjects/PurchasePLP';
import { customerDetails } from '../pageObjects/customerDetails';
import { testData } from '../pageObjects/testData';
import { DeliveryDetails } from '../pageObjects/DeliveryDetails';

test("xpath using purchase end to end",async({page})=>{
    test.setTimeout(50000);
    await page.goto(Urls.pageAllProducts);
    await page.waitForTimeout(5000);

    const plppage=new PurchasePLP(page);
    
    const buttonsort=page.locator(plppage.buttonSort);
    buttonsort.click();
    await page.waitForTimeout(5000);
    const Americano=page.locator(plppage.addtoCard);
    await page.waitForTimeout(3000);
    Americano.click();
    
    const viewcart=page.locator(plppage.viewCard);
    await page.waitForTimeout(5000);
    viewcart.click(); 
    const emptycardassertion=page.locator(plppage.emptyCard);
    await expect(emptycardassertion).not.toBeVisible();
    const checkout=page.locator(plppage.checkouts);
    await page.waitForTimeout(2000);
    checkout.click();

    const customerdetails=new customerDetails; 

    const fieldemail=page.locator(customerdetails.Email);
    await fieldemail.fill(testData.customer.Email);
    const fieldfirstname=page.locator(customerdetails.Fname);
    await fieldfirstname.fill(testData.customer.Firstname);
    const fieldlastname=page.locator(customerdetails.Lname);
    await fieldlastname.fill(testData.customer.Lastname);
    const fieldphone=page.locator(customerdetails.Phone);
    await fieldphone.fill(testData.customer.Phone);

    const delivers=new DeliveryDetails;
    const dropdownccountry=page.locator(delivers.dropdowncountry);
    await dropdownccountry.click();
    const selectdropdown=page.locator(delivers.selectcountry);
    await selectdropdown.click();
    const addressline=page.locator(delivers.address);
    await addressline.fill(testData.deliver.addressline);
    const cityline=page.locator(delivers.city);
    await cityline.fill(testData.deliver.cityline);
    const dropdownregion=page.locator(delivers.dropdownregion);
    await dropdownregion.click();
    const selectregion=page.locator(delivers.selectstate);
    await dropdownregion.click();
    const postal=page.locator(delivers.postal);
    await postal.fill(testData.deliver.postals);
    const checkout1=page.locator(delivers.check1);
    await checkout1.click();
    const checkout2=page.locator(delivers.check2);
    await checkout2.click();
    const order=page.locator(delivers.placeorder);
    await page.waitForTimeout(3000);
    await order.click();
    await page.waitForTimeout(5000);
    await expect(page.getByText("You'll receive a confirmation email soon")).toBeVisible();





});