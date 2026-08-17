import {expect} from '@playwright/test';
class SubscriptionCartPage
{
    constructor(page)
    {
      this.page=page;
      this.CartLink=page.getByRole('link',{name:" Cart"});
      this.Footer=page.locator("#footer").nth(0);
      this.SubscriptionText=page.locator("//h2[text()='Subscription']");
      this.EmailField=page.locator("#susbscribe_email");
      this.SubmitButton=page.locator("//button[@type='submit']");
      this.SuccessMessage=page.getByText("You have been successfully subscribed!");
    }
    async CartPage()
    {
      await this.CartLink.click();
      await this.Footer.scrollIntoViewIfNeeded();
      await expect(this.SubscriptionText).toBeVisible();
      await this.EmailField.fill("Manikantinti@gmail.com");
      await this.SubmitButton.click();
      await expect(this.SuccessMessage).toBeVisible();

    }
}
module.exports={SubscriptionCartPage};