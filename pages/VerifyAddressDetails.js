import{expect} from '@playwright/test';
class VerifyAddresDetails
{
    constructor(page)
    {
      this.page=page;
      //this.UserName=page.locator(".address_firstname address_lastname");
      this.AddressDetails=page.locator("li[class='address_city address_state_name address_postcode']");
    }
    async AddressDetailsValidation(address)
    {
      
      //const UserNameValidation=await this.UserName.nth(0).textContent();
      //await expect(this.UserNameValidation).toHaveText(userName);
      await expect(this.AddressDetails.nth(0)).toHaveText(address);
      //await this.page.pause();


    }
    async BillingAddressValidation(address)
    {
        await expect(this.AddressDetails.nth(1)).toHaveText(address);
        await this.page.pause();
    }
}
module.exports={VerifyAddresDetails};