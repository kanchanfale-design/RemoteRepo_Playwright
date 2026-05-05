const {test, expect}= require('@playwright/test');


//login OrangeHRM 
test('Login to OrangeHRM', async ({page}) => {
  // Test implementation here
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
await page.waitForTimeout(1000);
// wait for 5 sec
await (expect(page)).toHaveTitle('OrangeHRM');

//Login to OrangeHRM
await page.getByPlaceholder('Username').fill('Admin');
await page.getByPlaceholder('Password').fill('admin123');
await page.getByRole('button', { name: 'Login' }).click();
await page.waitForTimeout(2000);


});