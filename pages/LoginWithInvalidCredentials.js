import {expect} from '@playwright/test'
class LoginWithInvalidCredentials 
{
    constructor(page)
     {
        this.page = page;
        this.LoginLink=page.getByRole('link',{name:" Signup / Login"});
        this.LoginScreenTitle = page.getByText("Login to your account");
        this.EmailAddress = page.locator("//input[@name='email']").nth(0);
        this.Password = page.locator("//input[@name='password']");
        this.LoginButton = page.locator("//button[text()='Login']");
        this.ErrorMessage=page.getByText("Your email or password is incorrect!");
    }
    async InvalidLogin(email,password) 
    {
        await this.LoginLink.click();
        await expect(this.LoginScreenTitle).toBeVisible();
        await this.EmailAddress.fill(email);
        await this.Password.fill(password);
        await this.LoginButton.click();
        await expect(this.ErrorMessage).toBeVisible();
        

    }
}
module.exports={LoginWithInvalidCredentials};