import{test, expect} from '@playwright/test';



test("Practicing the previous code",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.locator("#username").click();
    await page.locator("#username").fill("tomsmith");
    await page.locator('#password').click();
    await page.locator("#password").fill("SuperSecretPassword!");
    await page.locator (".radius").click();
     expect(page.getByText("You logged into a secure area")).toBeVisible();
    await expect(page.locator('h4')).toContainText('Welcome to the Secure Area. When you are done click logout below.');
    await page.getByRole('link', {name: "Logout"}).click();

})