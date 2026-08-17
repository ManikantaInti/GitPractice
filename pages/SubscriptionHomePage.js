import {expect} from '@playwright/test';
class SubscriptionHomePage
{
    constructor(page)
    {
      this.page=page;
      this.SubscriptionEmail=page.locator("#susbscribe_email");
      this.SubscriptionTitle=page.locator("//h2[text()='Subscription']");
      this.SubmitButton=page.locator("//button[@type='submit']");
      this.SuccessMessage=page.getByText("You have been successfully subscribed!")

    }
    async SubscriptionHome()
    {
      await this.SubscriptionEmail.scrollIntoViewIfNeeded();
      await expect(this.SubscriptionTitle).toBeVisible();
      await this.SubscriptionEmail.fill("manikantainti14@gmail.com");
      await this.SubmitButton.click();
      await expect(this.SuccessMessage).toBeVisible();
    }
}
module.exports={SubscriptionHomePage};