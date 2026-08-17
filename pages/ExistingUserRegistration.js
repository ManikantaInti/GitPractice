import {expect} from '@playwright/test';
class ExistingUserRegistration
{
    constructor(page)
    {
      this.page=page;
      this.ErrorMessage=page.getByText("Email Address already exist!");
    }
    async ExistingUser()
    {
     await expect(this.ErrorMessage).toBeVisible();
    }
}
module.exports={ExistingUserRegistration};