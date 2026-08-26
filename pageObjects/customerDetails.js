import page from '@playwright/test';
class customerDetails{

    constructor(page){
    this.page=page; 
    this.Email="xpath=//input[@type='email']";
    this.Fname="xpath=//input[@aria-label='First name']";
    this.Lname="xpath=//input[@aria-label='Last name']";
    this.Phone="xpath=//input[@aria-label='Phone']";
}
}

export {customerDetails};