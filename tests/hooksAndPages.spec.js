import {test, expect} from '@playwright/test';
import { chromium } from '@playwright/test';

let browser; 
let context;
let page;
test.beforeAll(async () => {
    browser = await chromium.launch();
    console.log('Before all launching the chromium Browser ');
})
test.beforeEach(async () => {
    context = await browser.newContext()
     
    page = await context.newPage();
    await page.goto('https://the-internet.herokuapp.com/');
});
test.afterEach(async() =>{
    await context.close();
    await page.close();
    console.log('Before each launched new page')
})
test.afterAll(async()=>{
    await browser.close();
    console.log('After all closed the browser')
})
test('A/B Testing ', async()=>{

   await page.click('text="A/B Testing"')
   const header = await page.locator('h3').textContent();
   expect(header).toBe('A/B Test Variation 1');
   const url = await page.url();
   expect(url).toBe('https://the-internet.herokuapp.com/abtest');
   console.log('A/B Testing completed')
    

}) 
test( 'Checkboxes verification', async()=>{
    await page.click('text="Checkboxes"')
    const checkbox1 = await page.isChecked('input[type="checkbox"]:first-child');
    expect(checkbox1).toBe(false)

})
test('Geolocation setting in the context and verification', async () => {71.4814013
    context = await browser.newContext({
        geolocation: { latitude: 34.0264513 , longitude: 71.4814013 }, 
        
        permissions: ['geolocation']})
    page = await context.newPage();
    await page.goto('https://the-internet.herokuapp.com/geolocation');
    await page.click('button');
    const location = await page.locator('#lat-value').textContent();
    const longitude = await page.locator('#long-value').textContent();
    expect(parseFloat(location)).toBe(34.0264513);
    expect(parseFloat(longitude)).toBe(71.4814013);
    console.log('Geolocation setting in the context and verification completed')
})
// test('Geolocation again checking the current location', async () => {
    
     
//         await page.click('text="Geolocation"');
//         await page.click('button');
//         const location = await page.locator('#lat-value').textContent();
//         const longitude = await page.locator('#long-value').textContent();
//         console.log('Latitude:', location);
//         console.log('Longitude:', longitude);
//         // Update these values after you see what is logged
//         expect(parseFloat(location)).toBe(34.0264513);
//         expect(parseFloat(longitude)).toBe(71.4814013);
//         console.log('Geolocation again checking the current location completed')
    
   
// })    