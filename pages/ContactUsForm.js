import {expect} from '@playwright/test';
class ContactUsForm
{
    constructor(page)
    {
      this.page=page;
      this.ContactusLink=page.getByRole('link',{name:" Contact us"});
      this.ContactUsTitle=page.getByText("Get In Touch");
      this.UserName=page.getByPlaceholder("Name");
      this.Email=page.locator("//input[@type='email']").nth(0);
      this.Subject=page.getByRole('textbox',{name:"subject"});
      this.Message=page.locator("#message");
      this.FileUpload=page.locator("//input[@type='file']");
      this.SubmitButton=page.locator("//input[@type='submit']");
    }
    async Contactus(userName,email,subject,message)
    {
       await this.ContactusLink.click();
       await expect(this.ContactUsTitle).toBeVisible();
       await this.UserName.fill(userName);
       await this.Email.fill(email);
       await this.Subject.fill(subject);
       await this.Message.fill(message);
       await this.FileUpload.setInputFiles('testdata/Day4-Operators.pdf');
       await this.SubmitButton.click();
       
    }
}
module.exports={ContactUsForm};