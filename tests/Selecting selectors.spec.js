import{test, expect} from "@playwright/test"

test("selecting selctors practice", async({page})=>{
    await page.goto('http://127.0.0.1:5500/tests/clickme.html');
    // Selecting by ID
    await page.locator('#clickButton').click();
    // Selecting by Class
    await page.locator('.button-style').click();
    // Selecting by Tag and Class
    await page.locator("button.button-style").click();
    //Selecting by Attribute value
    await page.locator('[data-action="increment"]').click();
    // Selecting by Partial Attribute Value 
    await page.locator('[role*="but"]').click();
    // Selecting by Text Content
    await page.locator('text=Click Me').click();
    //Combine selectors for precision text and class
    await page.locator('.button-style:text("Click Me")').click();
    // Find elements for cotainting specific text , has-text
    await page.locator('button:has-text("Click Me")').click();
    // Attribute and Text combination 
    await page.locator('[data-action="increment"]:text("Click Me")').click();
    // Get by text
    await page.getByText('Click Me').click();
    // Get by role
    await page.getByRole('button', { name: 'Click Me' }).click();
    // Get by role and name
    await page.getByRole('button', { name: 'Click Me', exact: true }).click();
    // Get by role and regular expression
    await page.getByRole('button', { name: /click me/i }).click();
})