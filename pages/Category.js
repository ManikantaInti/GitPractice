import {expect} from '@playwright/test';
class Category
{
    constructor(page)
    {
      this.page=page;
      this.CategoryHeading=page.locator("//h2[text()='Category']");
      this.WomenLink=page.locator("a[href='#Women']");
      this.WomenCategoryLink=page.locator("//a[text()='Tops ']");
      this.WomenCategoryHeading=page.getByText("Women - Tops Products");
      this.MenLink=page.locator("a[href='#Men']");
      this.MenCategoryLink=page.locator("//a[text()='Tshirts ']");
      this.MenCategoryVerification=page.locator(" //span[text()='Tshirts']");

    }
    async CategoryCheck()
    {
       await expect(this.CategoryHeading).toBeVisible();
       await this.WomenLink.click();
       await this.WomenCategoryLink.click();
       await expect(this.WomenCategoryHeading).toHaveText("Women - Tops Products");
       await this.MenLink.click();
       await this.MenCategoryLink.click();
       await expect(this.MenCategoryVerification).toBeVisible();
    }
}
module.exports={Category};