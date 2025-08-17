import{test, expect} from '@playwright/test';



test.describe('Playwright Assertions', () => {


test('playwright assertions', async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/')
// TO Have URL 
     await expect(page).toHaveURL('https://the-internet.herokuapp.com/');
     // To have Title
     await expect(page).toHaveTitle('The Internet');
    
})
test('More assertions',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com');
     //Store Value than verify
let Textis = await page.locator('h1').textContent();
         expect(Textis).toBe('Welcome to the-internet');

    // To be Visible 
    await expect(page.locator('h1')).toBeVisible();
    // To have Text
    await expect(page.locator('h2')).toHaveText('Available Examples');
    // To contain Text
    await expect(page.locator('body')).toContainText('WYSIWYG ');
    // To Have Count
    await expect (page.locator('a')).toHaveCount(46);
    // To be Checked
    await page.getByRole('link', { name: 'Checkboxes' }).click();
    let checkbox = [page.getByRole('checkbox').nth(0),
     page.getByRole('checkbox').nth(1)]
     await checkbox[0].check();
     await checkbox[1].uncheck();
     await expect(checkbox[0]).toBeChecked();
     await expect(checkbox[1]).not.toBeChecked();



})

 test('More Assterions', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/login');
    // To be enabled
    await expect(page.locator('#username')).toBeEnabled();
// To have Value
    await page.locator('#username').fill('tomsmith');
    await expect(page.locator('#username')).toHaveValue('tomsmith');
    // To be focused
    await expect(page.locator('#username')).toBeFocused();
    // To be empty
    await expect(page.locator('#password')).toBeEmpty();
    // To have attribute
    await expect(page.locator('.radius')).toHaveAttribute('type', 'submit');
    // To have class
    await expect(page.locator('.radius')).toHaveClass(/radius/);
    // To match selector
    await expect(page.locator('.radius')).toHaveCSS('background-color', 'rgb(43, 166, 203)');


})

})