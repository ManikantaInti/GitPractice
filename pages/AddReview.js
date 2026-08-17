import {expect} from '@playwright/test';
class AddReview
{
    constructor(page)
    {
      this.page=page;
      this.ProductsLink=page.getByRole('link',{name:"Products"});
      this.ProductDetailsTitle=page.locator("//h2[text()='All Products']");
      this.AllProducts=page.locator(".single-products");
      this.ViewProductLink=page.locator('a:has-text("View Product")');
      this.WriteReviewTitle=page.getByText("Write Your Review");
      this.Name=page.getByPlaceholder("Your Name");
      this.Email=page.locator("#email");
      this.ReviewTextBox=page.locator("//textarea[@name='review']");
      this.SubmitButton=page.getByRole('button',{name:"Submit"});
      this.SuccessMessage=page.getByText("Thank you for your review.");
    }

    async AddReviewProduct()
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
        await this.page.pause(); 
        await expect(this.WriteReviewTitle).toBeVisible();
        await this.Name.fill("manikanta");
        await this.Email.fill("manikantainti14@gmail.com");
        await this.ReviewTextBox.fill("Testing");
        await this.SubmitButton.click();
        await expect(this.SuccessMessage).toBeVisible();

    }
}
module.exports={AddReview};