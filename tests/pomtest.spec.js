import {test, expect} from '@playwright/test';
import PomManager from './POM/PomManager.js';   

let pm;
 test.describe('Login Test', ()=>{

    test.beforeEach(async ({page}) => {
     pm = new PomManager (page);
})
test.afterEach(async () => {
    await page.close();
    console.log('After each closed the page');
})
  test('Login with valid credentials', async ({page}) => {
    await pm.loginpage.navigateToLoginPage();
    await pm.loginpage.enterUsername('tomsmith', 'SuperSecretPassword!'); 
    await pm.securePage.assertLoggedInMessage('You logged into a secure area!');
    console.log('Login with valid credentials completed');

  })

 });


  test.describe('Checking checkboxes ', ()=>{

    test.beforeEach(async ({page}) => {
     pm = new PomManager (page);
})
test.afterEach(async () => {
    await page.close();
    console.log('After each closed the page');
})

test('Checkboxes Test', async ({page}) => {
    await pm.checkboxesPage.navigateToCheckboxesPage();
    await pm.checkboxesPage.clickCheckbox();

  })
})
