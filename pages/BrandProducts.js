import {expect} from '@playwright/test';
class BrandProducts
{
    constructor(page)
    {
      this.page=page;
      this.ProductsLink=page.getByRole('link',{name:" Products"});
      this.BrandVerification=page.locator("//h2[text()='Brands']");
      this.PoloLink=page.locator("//a[text()='Polo']");
      this.TitleHeading=page.locator("h2[class='title text-center']");
      this.MadameLink=page.locator("//a[text()='Madame']");
    }
    async Brand()
    {
      await this.ProductsLink.click();
      await expect(this.BrandVerification).toHaveText("Brands");
      await this.PoloLink.click();
      const PoloTitle=await this.TitleHeading.textContent();
      console.log(PoloTitle);
      await this.MadameLink.click();
      const MadameTitle=await this.TitleHeading.textContent();
      console.log(MadameTitle)
    }
}
module.exports={BrandProducts};