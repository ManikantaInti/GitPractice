import {expect} from '@playwright/test'
class UserLogout
{
    constructor(page)
    {
      this.page=page;
      this.LogoutLink=page.getByRole('link',{name:" Logout"});
      this.LoginTitle=page.getByText("Login to your account");
    }
    async Logout()
    {
        await this.LogoutLink.click();
        await expect(this.LoginTitle).toBeVisible();

    }
}
module.exports={UserLogout}