import page from '@playwright/test';
class PurchasePLP{

    constructor(page){
        this.page=page;
        this.buttonSort="xpath=//span[text()='Sorting']";
        this.addtoCard="xpath=//div[@data-slug='americano']//span[text()='Add to Cart' ]";
        this.viewCard="xpath=/html/body/div[1]/div/div[4]/div/div/div[2]/div/div[2]/div/div/div[1]/div/div/div/main/div[2]/section/div/div[4]/button/span";
        this.emptyCard="xpath=//h2[@data-hook='EmptyState.title']";
        this.checkouts="xpath=//span[text()='Checkout']";
    }
}
export {PurchasePLP};