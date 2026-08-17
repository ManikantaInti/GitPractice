import {expect} from '@playwright/test'
class RemoveProduct
{
    constructor(page)
    {
      this.page=page;
      this.RemoveProductList=page.locator(".cart_quantity_delete");
      this.Productsverification=page.locator(".cart_description p");
    }
    async RemoveProducts()
    {
     /*while (await this.RemoveProductList.count() > 0) {
     const countBefore = await this.RemoveProductList.count();
     await this.RemoveProductList.first().click();
     await expect(this.RemoveProductList).toHaveCount(countBefore - 1);
    }*/
    const productCount=await this.RemoveProductList.count();
    for(let i=0;i<productCount;i++)
    {
      await this.RemoveProductList.nth(i).click();
    }
    await expect(this.RemoveProductList).toHaveCount(0);
}
}
module.exports={RemoveProduct};