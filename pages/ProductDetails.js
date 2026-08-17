import {test,expect} from '@playwright/test';
 
class ProductDetails
{
    constructor(page)
    {
      this.page=page;
      this.ProductsLink=page.getByRole('link',{name:"Products"});
      this.ProductDetailsTitle=page.locator("//h2[text()='All Products']");
      this.AllProducts=page.locator(".single-products");
      this.ViewProductLink=page.locator('a:has-text("View Product")');
      this.ProductInfomation=page.locator(".product-information");
      this.ProductName=this.ProductInfomation.locator('h2');
      this.ProductTypeCount=this.ProductInfomation.locator('p');
      //const count=this.ProductInfomation.locator('p');
      this.productPrice=this.ProductInfomation.locator('span').nth(1);
      
    }
    async Products()
    {
      await this.ProductsLink.click();
      await expect(this.ProductDetailsTitle).toBeVisible();
      const productsCount=await this.AllProducts.count();
      //await expect(productsCount).toBeVisible();
      for(let i=0;i<productsCount;i++)
      {
        const product=this.AllProducts.nth(i);
        const name = await product.locator('p').first().textContent();
        if(name==='Blue Top')
        {
            await this.ViewProductLink.nth(i).click();
            break;
        }
      }

     //const ProductName=await this.ProductInfomation.locator('h2').textContent();
     const productTitle=await this.ProductName.textContent();
     const productPrice=await this.productPrice.textContent(); 
     console.log("ProductName:"+productTitle);
     console.log("Price:"+productPrice);
     const Count=await this.ProductTypeCount.count();
     for(let i=0;i<Count;i++)
     {
       const productTypeName=await this.ProductTypeCount.nth(i).textContent();
       console.log(productTypeName);
     }
     
    }
}
module.exports={ProductDetails};