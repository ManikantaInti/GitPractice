import{expect} from '@playwright/test'
class ScrollUpFunc
{
    constructor(page)
    {
        this.page=page;
        this.SubscriptionText=page.locator("//h2[text()='Subscription']");
        this.UpArrowLink=page.locator("i[class='fa fa-angle-up']");
        this.TextVerification=page.locator("//h2[text()='Full-Fledged practice website for Automation Engineers']");
    }
    async ScrollUp()
    {
        await this.SubscriptionText.scrollIntoViewIfNeeded();
        await expect(this.SubscriptionText).toBeVisible();
        //await this.UpArrowLink.click();
        await this.page.keyboard.press('PageUp');
        await expect(this.TextVerification.nth(0)).toBeVisible();
    }
}
module.exports={ScrollUpFunc};