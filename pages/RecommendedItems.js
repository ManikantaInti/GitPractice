import {expect} from '@playwright/test';
class RecommendedItems
{
    constructor(page)
    {
      this.page=page;
      this.RecommendationItemsTitle=page.getByText("recommended items");
      this.productList=page.locator("div[class='item']");
      this.AddCartLink=page.getByText("Add to cart");
      this.ViewCartLink=page.getByRole('link',{name:"View Cart"});
      this.ProductName=page.locator(".cart_description");
      
    }
    async RecommendedItemProducts()
    {
      //await page.keyboard.press('End');
      await this.RecommendationItemsTitle.scrollIntoViewIfNeeded();
      await expect(this.RecommendationItemsTitle).toBeVisible();
      const Productcount=await this.productList.count();
      for(let i=0;i<Productcount;i++)
      {
        await this.AddCartLink.first().click();
      }
      await this.ViewCartLink.click();
      const productName=await this.ProductName.textContent();
      console.log('After adding product to cart'+productName);
    }
}
module.exports={RecommendedItems};