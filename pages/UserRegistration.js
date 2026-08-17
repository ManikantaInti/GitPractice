import{expect} from '@playwright/test';
class UserRegistration
{
    constructor(page)
    {
        this.page=page;
        this.DashboardTitle=page.getByRole("heading", { name: 'AutomationExercise' });
        this.SignupLink=page.getByRole("link",{name:'Signup / Login'})
        this.NewUserSignupScreen=page.locator("//h2[text()='New User Signup!']");
        this.Name=page.locator("//input[@name='name']");
        this.EmailAddress=page.locator("//input[@name='email']").nth(1);
        this.SignupButton=page.getByRole('button',{name:"Signup"});
        this.AccountInfomation=page.getByRole("heading",{name:'Enter Account Information'});
        this.title=page.locator("input[value='Mr']");
        this.NameVerification=page.locator("#name");
        this.emailVerification=page.locator("#email");
        this.Password=page.locator("#password");
        this.DateSelectorDays=page.locator("#days");
        this.DateSelectorMonth=page.locator("#months");
        this.DateSelectorYear=page.locator("#years");
        this.newsletterCheckbox=page.getByRole("checkbox",{name:"Sign up for our newsletter!"});
        this.FirstName=page.locator("#first_name");
        this.LastName=page.locator("#last_name");
        this.Company=page.getByRole("textbox",{name:'company'}).nth(0);
        this.AddressTextBox=page.locator("#address1");
        this.State=page.getByRole('textbox',{name:"state"});
        this.City=page.locator("#city");
        this.Zipcode=page.locator("#zipcode");
        this.MobileNumber=page.locator("#mobile_number");
        this.CreateAccountButton=page.getByRole('button',{name:"Create Account"});
        this.AccountCreationConfirmation=page.locator("//b[text()='Account Created!']");
        this.continueButton=page.getByRole('link',{name:"Continue"});
        this.LoggedUserVerification=page.getByText("Logged in as ");
        this.DeleteAccountlink=page.getByRole('link',{name:"Delete Account"});
        this.AccountDeleteConfirmation=page.getByText("Account Deleted!");
        this.DeleteContinueButton=page.getByRole('link',{name:"Continue"});
    }

    async UrlNavigation(url)
    {
        await this.page.goto(url);
        await expect(this.DashboardTitle).toBeVisible();
    }
    async NewUserSignUp(name,email)
    {
        await this.SignupLink.click();
        await expect(this.NewUserSignupScreen).toHaveText("New User Signup!");
        await this.Name.fill(name);
        await this.EmailAddress.fill(email);
        await this.SignupButton.click();  
        
    }
    async CreatingAccount(password,day,month,year,firstName,lastName,companyName,address,state,city,zipcode,mobileNumber)
    {
        await expect(this.AccountInfomation).toBeVisible();
        await this.title.click();
        await expect(this.NameVerification).toHaveValue("Manikanta");
        await expect(this.emailVerification).toHaveValue("manikantainti14@gmail.com");
        await this.Password.fill(password);
        //await this.page.pause();
        await this.DateSelectorDays.click();
        await this.DateSelectorDays.selectOption(day);
        await this.DateSelectorMonth.click();
        await this.DateSelectorMonth.selectOption(month);
        await this.DateSelectorYear.click();
        await this.DateSelectorYear.selectOption(year);
        await this.newsletterCheckbox.click();
        //await this.page.pause();
        await this.FirstName.fill(firstName);
        await this.LastName.fill(lastName);
        await this.Company.fill(companyName);
        await this.AddressTextBox.fill(address);
        await this.State.fill(state);
        //await this.page.pause();
        await this.City.fill(city);
        await this.Zipcode.fill(zipcode);
        await this.MobileNumber.fill(mobileNumber);
        await this.CreateAccountButton.click();
        await expect(this.AccountCreationConfirmation).toBeVisible();
        await this.continueButton.click();
        await expect(this.LoggedUserVerification).toHaveText(`Logged in as ${firstName}`);
       
       
    }
    async DeleteAccount()
    {
        await this.DeleteAccountlink.click();
        await expect(this.AccountDeleteConfirmation).toBeVisible();
        await this.DeleteContinueButton.click();
    }

}
module.exports={UserRegistration};