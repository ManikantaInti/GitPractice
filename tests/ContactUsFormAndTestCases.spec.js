import {test} from '@playwright/test';
import {UserRegistration} from '../pages/UserRegistration';
import {ContactUsForm} from '../pages/ContactUsForm';
const userRegistrationData= JSON.parse(JSON.stringify(require("../testdata/UserRegistration.json")));
const ContactUsData=JSON.parse(JSON.stringify(require("../testdata/ContactUsForm.json")));
import {TestCasespage} from '../pages/TestCasespage';
test("ContactUsForm",
    {
        annotation:
        {
          type:'Test Case 6',
          description:'Contact Us Form',
        },

    },
    async({page})=>
{
       const userRegistration = new UserRegistration(page);
       await userRegistration.UrlNavigation(userRegistrationData.url);
       const contactUsForm=new ContactUsForm(page);
       await contactUsForm.Contactus(
            ContactUsData.userName,ContactUsData.email,ContactUsData.subject,ContactUsData.message);
});

test("TestCases Page",
    {
      annotation:
      {
        type:'Test Case 7',
        description:'Verify Test Cases Page',
      },
    },
async({page})=>
{
    const userRegistration = new UserRegistration(page);
    await userRegistration.UrlNavigation(userRegistrationData.url);
    const testcasespage=new TestCasespage(page);
    await testcasespage.TestCases();

});