import page from '@playwright/test';
class loginObjects{
    constructor(page){
        this.page=page;
        this.buttonclick="xpath=//span[text()='Log In']";
        this.signups="//button[@aria-label='Already a member? Log In']"
        this.email="xpath=//input[@type='email']";
        this.password="xpath=//input[@type='password']";
        this.finallog="//button[@aria-label='Log In']";

    }
}
export {loginObjects};