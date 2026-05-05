// Tool Shop Sign in test
const {test, expect}= require('@playwright/test');

test('Login to Tool Shop', async ({page}) => { 

await page.goto('https://practicesoftwaretesting.com/');

    // Click on the "Sign In" link
    await page.locator("a[routerlink='/auth/login']").click();
    await page.waitForTimeout(2000);

    // Click on Contact Us
    await page.locator("a[routerlink='/contact']").click();
    await page.waitForTimeout(2000);
    // Fill the contact form
    await page.locator('#first_name').fill('Kanchan');
    await page.locator('#last_name').fill('Fale');
    await page.getByPlaceholder('Your email *').fill('kanchan.fale@example.com');
      await page.waitForTimeout(2000);

    // write message in message box 
    
    await page.locator("textarea[data-test='message']").fill('Hello, I have a question about your products.');
await page.waitForTimeout(2000);






    
})
