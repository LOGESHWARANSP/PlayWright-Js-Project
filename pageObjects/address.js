import page from '@playwright/test';

class address{
    constructor(page){
        this.page=page;
        this.accountbutton="xpath=//div[@class='h1_yPw' and @aria-label='logeshwaran25082005 account']"
        this.address="xpath=//span[text()='My Addresses']";
        this.iframelocator="xpath=//iframe[@title='My Addresses']";
        this.buttonAddAddress="xpath=//div[@class='_10o0_ _26mkp hidden-mobile' and @data-hook='add-address-button']//button[@data-hook='button' and text()='Add New Address']";
        this.newadress="xpath=/html/body/div[1]/div/div[4]/iframe";
        this.firstname="xpath=//input[@name='firstName']";
        this.lastname="xpath=//input[@name='lastName']";
        this.company="xpath=//input[@name='company']";
        this.addressline1="xpath=//input[@name='addressLine1']";
        this.addressline2="xpath=//input[@name='addressLine2']";
        this.city="xpath=//input[@name='city']";
        this.country="xpath=//input[@name='country']";
        this.selectcountry="xpath=//div[@data-hook='dropdown-item-IND']";
        this.region="xpath=//input[@name='subdivision']";
        this.regionselect="xpath=//div[@data-hook='dropdown-item-PY']";
        this.zipcode="xpath=//input[@name='zipCode']";
        this.phone="xpath=//input[@name='phone']";
        this.submit="xpath=//button[@data-hook='submit-add-address']";
        this.verify="xpath=//address[@data-hook='formatted-address']";

    }
}
export {address};
