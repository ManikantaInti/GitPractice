import {expect} from '@playwright/test';
class SearchProduct
{
    constructor(page)
    {
      this.page=page;
      this.ProductsLink=page.getByRole('link',{name:"Products"});
      this.ProductDetailsTitle=page.locator("//h2[text()='All Products']");
      this.SearchBox=page.getByPlaceholder("Search Product");
      this.SearchButton=page.locator("//button[@type='button']");
      this.SearchedProductsTitle=page.getByText("Searched Products");
      this.ProductVerification=page.locator("div[class='productinfo text-center']");
      this.ProductTitle=this.ProductVerification.locator('p')
    }
    async SearchingProducts()
    {
      await this.ProductsLink.click();
      await expect(this.ProductDetailsTitle).toBeVisible();
      await this.SearchBox.fill('Sleeveless Dress');
      await this.SearchButton.click();
      //await this.page.pause();
      await expect(this.SearchedProductsTitle).toBeVisible();
      const productTitle=await this.ProductTitle.textContent();
      console.log(productTitle);

    }
}
module.exports={SearchProduct};