import {expect} from '@playwright/test';
class TestCasespage
{
    constructor(page)
    {
      this.page=page;
      this.TestCasesButton=page.getByRole('button',{name:'Test Cases'});
      this.TestCasesScreen=page.locator("//b[text()='Test Cases']");
    }

    async TestCases()
    {
      await this.TestCasesButton.click();
      await expect(this.TestCasesScreen).toBeVisible();
    }
}
module.exports={TestCasespage};