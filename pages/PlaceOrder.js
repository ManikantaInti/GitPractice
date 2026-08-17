import{expect} from '@playwright/test';
class PlaceOrder
{
    constructor(page)
    {
      this.page=page;
      this.CheckoutLink=page.locator("//a[text()='Proceed To Checkout']");
      this.RegisterAndLoginLink=page.getByRole('link',{name:"Register / Login"});
      this.CartLink=page.getByRole('link',{name:"Cart"});
      this.UserNameCheck=page.locator(".address_firstname ").nth(1);
      this.ProductNameConfrimation=page.locator("h4 a");
      this.MessageBox=page.locator("//textarea[@name='message']");
      this.PlaceOrderButton=page.getByRole('link',{name:"Place Order"});
      this.NameOnCard=page.locator("//input[@name='name_on_card']");
      this.CardNumber=page.locator("//input[@name='card_number']");
      this.CVVNumber=page.locator("//input[@name='cvc']");
      this.ExpiryMonth=page.locator("//input[@name='expiry_month']");
      this.ExpiryYear=page.locator("//input[@name='expiry_year']");
      this.PayAndConfirmOrderLink=page.getByRole('button',{name:'Pay and Confirm Order'});
      //this.SuccessMessage=page.getByText("Your order has been placed successfully!");
      this.SuccessMessage = page.getByRole('heading', {name: 'Order Placed!'});
    }
    async RegisterCheckout()
    {
     await this.CheckoutLink.click();
     await this.RegisterAndLoginLink.click();
    }
    async PlacingOrder(cardName,cardNumber,cVVNumber,expiryMonth,expiryYear)
    {
     await this.CartLink.click();
     await this.CheckoutLink.click();
     await this.UserNameCheck.textContent();
     await expect(this.UserNameCheck).toHaveText("Mr. Manikanta Inti");
     await this.ProductNameConfrimation.textContent();
     await expect(this.ProductNameConfrimation).toHaveText("Full Sleeves Top Cherry - Pink");
     await this.MessageBox.fill("Testing");
     await this.PlaceOrderButton.click();

     await this.NameOnCard.fill(cardName);
     await this.CardNumber.fill(cardNumber);
     await this.CVVNumber.fill(cVVNumber);
     await this.ExpiryMonth.fill(expiryMonth);
     await this.ExpiryYear.fill(expiryYear);
     await this.PayAndConfirmOrderLink.click();
     //await this.page.pause();
     await expect(this.SuccessMessage).toBeVisible();
     //await this.page.pause();
    }
}
module.exports={PlaceOrder};