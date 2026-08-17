import {expect} from '@playwright/test';
class CartProductQuantity
{
    constructor(page)
    {
      this.page=page;
      this.Allproducts=page.locator("div[class='productinfo text-center']");
      this.product=this.Allproducts.locator('p');
      this.ViewproductLink=page.getByText("View Product");
      this.Quantity=page.locator("#quantity");
      this.AddToCartButton=page.getByText("Add to cart");
      this.ViewCartLink=page.locator("//u[text()='View Cart']");
      this.ProductNameCheck=page.locator(".cart_description a");
      this.ProductQuantityCheck=page.locator(".cart_quantity button");
    }
    async CartProduct()
    {
      const productscount=await this.Allproducts.count();
      
      for(let i=0;i<productscount;i++)
      {
        const productName=await this.product.nth(i).textContent();
        if(productName==='Full Sleeves Top Cherry - Pink')
        {
            await this.ViewproductLink.nth(i).click();
            break;
        }
      }
       await this.Quantity.fill("");
       await this.Quantity.fill("4");
       //await this.page.pause();
       await this.AddToCartButton.click();
       await this.ViewCartLink.click();
       await this.ProductNameCheck.textContent();
       await expect(this.ProductNameCheck).toHaveText("Full Sleeves Top Cherry - Pink");
       await this.ProductQuantityCheck.textContent();
       await expect(this.ProductQuantityCheck).toHaveText("4");
    }
}
module.exports={CartProductQuantity};