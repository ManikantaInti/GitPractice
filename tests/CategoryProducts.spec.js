import {test} from '@playwright/test';
const userRegistrationData=JSON.parse(JSON.stringify(require("../testdata/UserRegistration.json")));
import {UserRegistration} from '../pages/UserRegistration';
import {Category} from '../pages/Category';
import { BrandProducts } from '../pages/BrandProducts';
import {SearchProduct} from '../pages/SearchProduct';
import {LoginWithValidCredentials} from '../pages/LoginWithValidCredentials';
import {SearchProductsAfterLogin} from '../pages/SearchProductsAfterLogin';
import {AddReview} from '../pages/AddReview';
import { RecommendedItems } from '../pages/RecommendedItems';

//Product related test cases 

test("View Category Products",
    {
        annotation:
        {
            type:'Test Case 18',
            description:'View Category Products'
        },
    },
    async({page})=>
{
    const userRegistration = new UserRegistration(page);
     await userRegistration.UrlNavigation(userRegistrationData.url);
     const category=new Category(page);
     await category.CategoryCheck();

});
test("Brand Products",
    {
        annotation:
        {
            type:'Test Case 19',
            description:'View & Cart Brand Products'
        },
    },
    async({page})=>
{
   const userRegistration = new UserRegistration(page);
   await userRegistration.UrlNavigation(userRegistrationData.url);
   const brandProducts=new BrandProducts(page);
   await brandProducts.Brand();
});

test("Search Products After Login",
    {
      annotation:
      {
        type:'Test Case 20',
        description:'Search Products and Verify Cart After Login'
      },
    },
    async({page})=>
{
   const userRegistration = new UserRegistration(page);
   await userRegistration.UrlNavigation(userRegistrationData.url);
   const searchProduct=new SearchProduct(page);
   await searchProduct.SearchingProducts();
   const loginWithValidCredentials=new LoginWithValidCredentials(page);
   await loginWithValidCredentials.Login(userRegistrationData.email,userRegistrationData.password,userRegistrationData.firstName);
   const searchProductsAfterLogin=new SearchProductsAfterLogin(page);
   await searchProductsAfterLogin.SearchProductsLogin();
   
})

test("Add Review on Products",
    {
       annotation:
       {
        type:'Test Case 21',
        description:'Add review on product'
       },
    },
    async({page})=>
{
   const userRegistration = new UserRegistration(page);
   await userRegistration.UrlNavigation(userRegistrationData.url);
   const addReview=new AddReview(page);
   await addReview.AddReviewProduct();
});

test("Adding RecommendedItems to Cart",
    {
      annotation:
      {
        type:'Test Case 22',
        description:'Add to cart from Recommended items'
      },
    },
    async({page})=>
{
    const userRegistration = new UserRegistration(page);
   await userRegistration.UrlNavigation(userRegistrationData.url);
   const recommendedItems=new RecommendedItems(page);
   await recommendedItems.RecommendedItemProducts();
});

