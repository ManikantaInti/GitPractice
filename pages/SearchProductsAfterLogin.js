class SearchProductsAfterLogin
{
  constructor(page)
  {
    this.page=page;
    this.CartLink=page.getByRole('link',{name:" Cart"});
    this.CartProductsCount=page.locator(".cart_product");
  } 
  async SearchProductsLogin()
  {
    await this.CartLink.click();
    const productCount=await this.CartProductsCount.count();
    console.log("products count in cart"+productCount);
  } 
}
module.exports={SearchProductsAfterLogin};