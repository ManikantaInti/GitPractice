import{expect} from '@playwright/test'
class LoginWithValidCredentials
{
    constructor(page)
    {
        this.page=page;
        this.LoginLink=page.getByRole('link',{name:'Signup / Login'});
        this.LoginScreenTitle=page.getByText("Login to your account");
        this.EmailAddress=page.locator("//input[@name='email']").nth(0);
        this.Password=page.locator("//input[@name='password']");
        this.LoginButton=page.locator("//button[text()='Login']");
        this.LoggedUserVerification=page.getByText("Logged in as ");
        this.DeleteAccountlink=page.getByRole('link',{name:"Delete Account"});
        this.AccountDeleteConfirmation=page.getByText("Account Deleted!");
    }

    async Login(email,password,firstname)
    {
       await this.LoginLink.click(); 
       await expect(this.LoginScreenTitle).toBeVisible();
       await this.EmailAddress.fill(email);
       await this.Password.fill(password);
       await this.LoginButton.click();
       await expect(this.LoggedUserVerification).toHaveText(`Logged in as ${firstname}`)
       
       
    }
    async DeleteAccount()
    {
        await this.DeleteAccountlink.click();
        await expect(this.AccountDeleteConfirmation).toBeVisible();
        
    }

}
module.exports={LoginWithValidCredentials}