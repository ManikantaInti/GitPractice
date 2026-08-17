import {test} from '@playwright/test';
import { ProductDetails  } from '../pages/ProductDetails';
import {UserRegistration} from '../pages/UserRegistration';
import {SearchProduct} from '../pages/SearchProduct';
import { SubscriptionHomePage } from '../pages/SubscriptionHomePage';
const userRegistrationData=JSON.parse(JSON.stringify(require("../testdata/UserRegistration.json")));
import {SubscriptionCartPage} from '../pages/SubscriptionCartPage';
import {AddProducts} from '../pages/AddProducts';
import {CartProductQuantity} from '../pages/CartProductQuantity';


test("Product Details",
    {
        annotation:
        {
            type:'Test Case 8',
            description:'Verify All Products and product detail page',
        },
    },
    async({page})=>
{
      const userRegistration = new UserRegistration(page);
      await userRegistration.UrlNavigation(userRegistrationData.url);
      const productDetails=new ProductDetails(page);
      await productDetails.Products();
      
});

test("Search product",
    {
      annotation:
      {
        type:'Test Case 9',
        description:'Search Product',
      },
    },
    async({page})=>
{
      const userRegistration = new UserRegistration(page);
      await userRegistration.UrlNavigation(userRegistrationData.url);
      const searchProduct=new SearchProduct(page);
      await searchProduct.SearchingProducts();

});

test("Subscription Home Page",
    {
        annotation:
        {
            type:'Test Case 10',
            description:'Verify Subscription in home page',
        },
    },async({page})=>
{
      const userRegistration = new UserRegistration(page);
      await userRegistration.UrlNavigation(userRegistrationData.url);
      const subscriptionHome=new SubscriptionHomePage(page);
      await subscriptionHome.SubscriptionHome();
      
});

test("Subscription Cart Page",
    {
        annotation:
        {
            type:'Test Case 11',
            description:'Verify Subscription in Cart page'
        },
    },
    async({page})=>
{
   const userRegistration = new UserRegistration(page);
   await userRegistration.UrlNavigation(userRegistrationData.url);
   const cartPage=new SubscriptionCartPage(page);
   await cartPage.CartPage();
});

test("Adding Products",
    {
        annotation:
        {
            type:'Test Case 12',
            description:'Add Products in Cart'
        },
    },
    async({page})=>
{
   const userRegistration = new UserRegistration(page);
   await userRegistration.UrlNavigation(userRegistrationData.url);
   const addProducts=new AddProducts(page);
   await addProducts.AddingProducts();
   
});

test("Product Quntity in Cart",
    {
        annotation:
        {
            type:'Test Case 13',
            description:'Verify Product quantity in Cart'
        },
    },
    async({page})=>
{
   const userRegistration = new UserRegistration(page);
   await userRegistration.UrlNavigation(userRegistrationData.url);
   const cartProductQuantity=new CartProductQuantity(page);
   await cartProductQuantity.CartProduct();
});

