import page from '@playwright/test';
class testData{

   static customer ={
Email:"logeshwaran25082005@gmail.com",
Firstname:"Logeshwaran",
Lastname:"S P",
Phone:"6369765477",
company:"spld family"
   }

   static deliver={
    addressline:"40 SMK Nagar",
    cityline:"kanchipuram",
    postals:"631702",
    addressline2:"dusi"
   }
   static Login={
      loginemail:"logeshwaran25082005@gmail.com",
      loginpassword:"Logesh@25",
      invalidemail:"logeshwarangmail.com",
      invalidpassword:"Logesh@45",
      nonexist:'logeshwaran@gmail.com'
   }
}
export {testData};