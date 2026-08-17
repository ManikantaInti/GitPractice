import {test} from '@playwright/test';
import {UserRegistration} from '../pages/UserRegistration';
const userRegistrationData= JSON.parse(JSON.stringify(require("../testdata/UserRegistration.json")));
const InvalidUserData= JSON.parse(JSON.stringify(require("../testdata/InvalidUserCredentials.json")));
import {LoginWithValidCredentials} from '../pages/LoginWithValidCredentials';
import { LoginWithInvalidCredentials } from '../pages/LoginWithInvalidCredentials';
import { UserLogout } from '../pages/UserLogout';
import {ExistingUserRegistration} from '../pages/ExistingUserRegistration';

test("UserSignup",
    {
       annotation:
       {
        type:'Test Case 1:',
        description:'Register User',
       },
   },    async ({page}) =>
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
   await userRegistration.DeleteAccount();
    
});

test("UserLogin",
    {
        annotation:
        {
            type:'Test Case 2:',
            description:'Login User with correct email and password',
        },
    },async({page})=>
{
 const userRegistration = new UserRegistration(page);
 await userRegistration.UrlNavigation(userRegistrationData.url);
 const loginWithValidCredentials=new LoginWithValidCredentials(page);
 await loginWithValidCredentials.Login(userRegistrationData.email,userRegistrationData.password,userRegistrationData.firstName);
 await loginWithValidCredentials.DeleteAccount();


});

test("InvalidUserLogin",
    {
        annotation:
        {
            type:'Test Case 3',
            description:'Login User with incorrect email and password',
        },
    },async({page})=>
{
    const userRegistration = new UserRegistration(page);
    await userRegistration.UrlNavigation(userRegistrationData.url);
   const loginWithInvalidCredentials=new LoginWithInvalidCredentials(page);
   await loginWithInvalidCredentials.InvalidLogin(InvalidUserData.email,InvalidUserData.password);


});

test("UserLogout",
    {
      annotation:
      {
        type:'Test Case 4',
        description:'Logout User',
      },
    },
async({page})=>
{
const userRegistration = new UserRegistration(page);
 await userRegistration.UrlNavigation(userRegistrationData.url);
 const loginWithValidCredentials=new LoginWithValidCredentials(page);
 await loginWithValidCredentials.Login(userRegistrationData.email,userRegistrationData.password,userRegistrationData.firstName);
 const userLogout=new UserLogout(page);
 await userLogout.Logout();

});

test("ExistingUserRegistration",
    {
        annotation:
        {
            type:'Test Case 5',
            description:'Register User with existing email'
        },
    },
    async({page})=>
{
    const userRegistration = new UserRegistration(page);
    await userRegistration.UrlNavigation(userRegistrationData.url);
    await userRegistration.NewUserSignUp(userRegistrationData.name,userRegistrationData.email);
    const existingUserRegistration=new ExistingUserRegistration(page);
    existingUserRegistration.ExistingUser();

});