//Validate User can remove a product from cart

const {test, expect}= require('@playwright/test');

test.only('Remove product from cart', async ({page}) => { 

await page.goto('https://practicesoftwaretesting.com/');
    // Click on the "Sign In" link
    //await page.locator("a[routerlink='/auth/login']").click();
    //await page.waitForTimeout(2000);        

    // Click on the "Products" link
    const product =page.locator("img[alt = 'Pliers']")
    await product.click();
    await page.waitForTimeout(2000);
    // Click on "Add to Cart" button
const addToCartButton = page.locator("button[id='btn-add-to-cart']")
await addToCartButton.click();
await page.waitForTimeout(2000);
// Product 2-add to cart 
const product1 =page.locator("img[alt = 'Slip Joint Pliers']")
await product1.click();
await page.waitForTimeout(2000);

const addToCartButton1 = page.locator("button[id='btn-add-to-cart']")
await addToCartButton1.click();
await page.waitForTimeout(2000);

const cartLink = page.getByRole('link', { name: 'Cart' })
await cartLink.click();
await page.waitForTimeout(2000);

// Click on the "Remove" button for the first product
const removeButton = page.locator("svg[data-icon ='xmark'] ").first();
await removeButton.click();
await page.waitForTimeout(5000);

// proceed to checkout
const checkoutButton = page.locator("button[data-test='proceed-1']")
await checkoutButton.click();
await page.waitForTimeout(2000);







})