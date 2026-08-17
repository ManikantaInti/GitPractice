import{test} from '@playwright/test';
import{UserRegistration} from '../pages/UserRegistration';
const userRegistrationData=JSON.parse(JSON.stringify(require("../testdata/UserRegistration.json")));
import {CartProductQuantity} from '../pages/CartProductQuantity';
import { PlaceOrder } from '../pages/PlaceOrder';
import {LoginWithValidCredentials} from '../pages/LoginWithValidCredentials';
const CardDetailsData=JSON.parse(JSON.stringify(require("../testdata/CardDetails.json")));
import { RemoveProduct } from '../pages/RemoveProduct';
import {AddProducts} from '../pages/AddProducts';
import { VerifyAddresDetails } from '../pages/VerifyAddressDetails';
import {DownloadInvoice} from '../pages/DownloadInvoice';
import {ScrollUpFunc} from '../pages/ScrollUpFunc';

test("Place order Register while checkout",
    {
        annotation:
        {
            type:'Test Case 14',
            description:'Place Order: Register while Checkout'

        },
    },
    async({page})=>
{
       const userRegistration = new UserRegistration(page);
       await userRegistration.UrlNavigation(userRegistrationData.url);
       const cartProductQuantity=new CartProductQuantity(page);
       await cartProductQuantity.CartProduct();
       const placeorder=new PlaceOrder(page);
       await placeorder.RegisterCheckout();
        await userRegistration.NewUserSignUp(userRegistrationData.name,userRegistrationData.email);
       await userRegistration.CreatingAccount(
        userRegistrationData.password,
        userRegistrationData.day,
        userRegistrationData.month,
        userRegistrationData.year,
        userRegistrationData.firstName,
        userRegistrationData.lastName,
        userRegistrationData.companyName,
        userRegistrationData.address,
        userRegistrationData.state,
        userRegistrationData.city,
        userRegistrationData.zipcode,
        userRegistrationData.mobileNumber

    );
    //const loginWithValidCredentials=new LoginWithValidCredentials(page);
     //await loginWithValidCredentials.Login(userRegistrationData.email,userRegistrationData.password,userRegistrationData.firstName);
     await placeorder.PlacingOrder(CardDetailsData.cardName,CardDetailsData.cardNumber,CardDetailsData.cVVNumber,CardDetailsData.expiryMonth,CardDetailsData.expiryYear);
     await userRegistration.DeleteAccount();

});
test("Register before Checkout",
    {
        annotation:
        {
          type:'Test Case 15',
          description:' Place Order: Register before Checkout'
        },
    },
    async({page})=>
{
    const userRegistration = new UserRegistration(page);
       await userRegistration.UrlNavigation(userRegistrationData.url);
       await userRegistration.NewUserSignUp(userRegistrationData.name,userRegistrationData.email);
       await userRegistration.CreatingAccount(
        userRegistrationData.password,
        userRegistrationData.day,
        userRegistrationData.month,
        userRegistrationData.year,
        userRegistrationData.firstName,
        userRegistrationData.lastName,
        userRegistrationData.companyName,
        userRegistrationData.address,
        userRegistrationData.state,
        userRegistrationData.city,
        userRegistrationData.zipcode,
        userRegistrationData.mobileNumber

    );
       const cartProductQuantity=new CartProductQuantity(page);
       await cartProductQuantity.CartProduct();
       const placeorder=new PlaceOrder(page);
       await placeorder.RegisterCheckout();
       await placeorder.PlacingOrder(CardDetailsData.cardName,CardDetailsData.cardNumber,CardDetailsData.cVVNumber,CardDetailsData.expiryMonth,CardDetailsData.expiryYear);
       await userRegistration.DeleteAccount(); 
});
test("Login before Checkout",
    {
       annotation:
       {
        type:'Test Case 16',
        description:'Place Order: Login before Checkout'
       },
    },
    async({page})=>
{
       const userRegistration = new UserRegistration(page);
       await userRegistration.UrlNavigation(userRegistrationData.url);
       const loginWithValidCredentials=new LoginWithValidCredentials(page);
        await loginWithValidCredentials.Login(userRegistrationData.email,userRegistrationData.password,userRegistrationData.firstName);
       const cartProductQuantity=new CartProductQuantity(page);
       await cartProductQuantity.CartProduct();
       const placeorder=new PlaceOrder(page);
       await placeorder.RegisterCheckout();
       await placeorder.PlacingOrder(CardDetailsData.cardName,CardDetailsData.cardNumber,CardDetailsData.cVVNumber,CardDetailsData.expiryMonth,CardDetailsData.expiryYear);
       await userRegistration.DeleteAccount(); 
});
test("Remove Products",
    {
      annotation:
      {
        type:'Test Case 17',
        description:'Remove Products From Cart'
      },
    },
    async({page})=>
{
       const userRegistration = new UserRegistration(page);
       await userRegistration.UrlNavigation(userRegistrationData.url);
       const addProducts=new AddProducts(page);
       await addProducts.AddingProducts();
       const removeProducts=new RemoveProduct(page);
       await removeProducts.RemoveProducts();

});

test("Validating Address Details",
    {
        annotation:
        {
            type:'Test Case 23',
            description:'Verify address details in checkout page'
        },
    },
    async({page})=>
{
        const userRegistration = new UserRegistration(page);
        await userRegistration.UrlNavigation(userRegistrationData.url);
        const loginWithValidCredentials=new LoginWithValidCredentials(page);
        await loginWithValidCredentials.Login(userRegistrationData.email,userRegistrationData.password,userRegistrationData.firstName);
        const cartProductQuantity=new CartProductQuantity(page);
        await cartProductQuantity.CartProduct();
        const placeorder=new PlaceOrder(page);
        await placeorder.RegisterCheckout();
        const verifyAddressDetails=new VerifyAddresDetails(page);
        await verifyAddressDetails.AddressDetailsValidation(userRegistrationData.city+" "+userRegistrationData.state+" "+userRegistrationData.zipcode);
        await verifyAddressDetails.BillingAddressValidation(userRegistrationData.city+" "+userRegistrationData.state+" "+userRegistrationData.zipcode);

});

test("Download Invoice",
    {
        annotation:
        {
            type:'Test Case 24',
            description:'Download Invoice after purchase order'
        },
    },
    async({page})=>
{
    const userRegistration = new UserRegistration(page);
       await userRegistration.UrlNavigation(userRegistrationData.url);
       const cartProductQuantity=new CartProductQuantity(page);
       await cartProductQuantity.CartProduct();
       const placeorder=new PlaceOrder(page);
       await placeorder.RegisterCheckout();
        await userRegistration.NewUserSignUp(userRegistrationData.name,userRegistrationData.email);
       await userRegistration.CreatingAccount(
        userRegistrationData.password,
        userRegistrationData.day,
        userRegistrationData.month,
        userRegistrationData.year,
        userRegistrationData.firstName,
        userRegistrationData.lastName,
        userRegistrationData.companyName,
        userRegistrationData.address,
        userRegistrationData.state,
        userRegistrationData.city,
        userRegistrationData.zipcode,
        userRegistrationData.mobileNumber

    );
    //const loginWithValidCredentials=new LoginWithValidCredentials(page);
     //await loginWithValidCredentials.Login(userRegistrationData.email,userRegistrationData.password,userRegistrationData.firstName);
     await placeorder.PlacingOrder(CardDetailsData.cardName,CardDetailsData.cardNumber,CardDetailsData.cVVNumber,CardDetailsData.expiryMonth,CardDetailsData.expiryYear);
     const downloadInvoice=new DownloadInvoice(page);
     await downloadInvoice.Invoice();
     await userRegistration.DeleteAccount();
    
});

test("ScrollUpUsingArrow",
    {
        annotation:
        {
            type:'Test Case 25',
            description:'Verify Scroll Up using Arrow button and Scroll Down functionality'
        },
    },async({page})=>
{
    const userRegistration = new UserRegistration(page);
    await userRegistration.UrlNavigation(userRegistrationData.url);
    const scrollUp=new ScrollUpUsingArrow(page);
    await scrollUp.ScrollUp();

});
test("ScrollUpWithoutArrow",
    {
        annotation:
        {
            type:'Test Case 26',
            description:'Verify Scroll Up without Arrow button and Scroll Down functionality'
        },
    },async({page})=>
{
    const userRegistration = new UserRegistration(page);
    await userRegistration.UrlNavigation(userRegistrationData.url);
    const scrollUp=new ScrollUpFunc(page);
    await scrollUp.ScrollUp();

});


