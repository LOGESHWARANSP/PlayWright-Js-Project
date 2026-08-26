import page from '@playwright/test';
class DeliveryDetails{
constructor(page){
    this.page=page;
    this.dropdowncountry="xpath=//div[@data-hook='form-field-country']";
    this.selectcountry="xpath=//div[text()='India']";
    this.address="xpath=//div[@data-hook='form-field-addressLine']//input[@role='combobox']";
    this.city="xpath=//input[@aria-label='City']";
    this.dropdownregion="xpath=//div[@data-hook='form-field-subdivision']";
    this.selectstate="xpath=//div[text()='Tamil Nadu']";
    this.postal="xpath=//input[@aria-label='Zip / Postal code']";
    this.check1="xpath=//span[text()='Continue']";
    this.check2="xpath=//span[text()='Continue']";
    this.placeorder="xpath=//span[text()='Place Order & Pay']";

}

}
export {DeliveryDetails};