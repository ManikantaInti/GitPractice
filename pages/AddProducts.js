import{expect} from '@playwright/test';
class AddProducts
{
    constructor(page)
    {
       this.page=page;
       this.ProductsLink=page.getByRole('link',{name:" Products"});
       this.Products=page.locator("div[class='productinfo text-center']");
       //this.Addproduct=this.Products.getByText('Add to cart');
       this.ContinueShoppingButton=page.getByText("Continue Shopping");
       this.ViewCartLink=page.getByText("View Cart");
       this.CartProductsCount=page.locator(".cart_product");
       this. rows=page.locator("tbody tr");
       this.CartPrice=page.locator(".cart_price");
       this.ExactPrice=this.CartPrice.locator('p');
       //this.Quantity=page.locator(".cart_quantity");
       this.CartQuantity = page.locator('.cart_quantity button');   
       this.CartTotalPrice=page.locator(' .cart_total p'); 
    }
    async AddingProducts()
    {
       await this.ProductsLink.click();
       for (let i = 0; i < 2; i++) 
       {
       const product = this.Products.nth(i);
       await product.hover();
       await product.getByText('Add to cart').click();
       if (i < 1) 
       {
       await this.ContinueShoppingButton.click();
       }
       }

       await this.ViewCartLink.click();
       const productCount=await this.CartProductsCount.count();
       await expect(this.CartProductsCount).toHaveCount(2);
       for(let i=0;i<productCount;i++)
       {
        await this.CartProductsCount.nth(i).textContent();
        
       }
      // await this.page.pause();
       const count=await this.rows.count();
       for(let i=0;i<count;i++)
       {
        const cartPrice=await this.ExactPrice.nth(i).textContent();
        const cartQuantity=await this.CartQuantity.nth(i).textContent();
        const cartTotalPrice=await this.CartTotalPrice.nth(i).textContent();
        console.log(cartPrice);
        console.log(cartQuantity);
        console.log(cartTotalPrice);

       }

    }
}
module.exports={AddProducts};