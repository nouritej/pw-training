import { test } from '../support/fixtures';

test('add a product to the cart', async ({ productPage }) => {
  
  await productPage.goto('the-hitchhikers-guide-to-the-galaxy_4');

  await productPage.expectEmtpyBasket();
  await productPage.addToBasket();

  await productPage.expectBasketCount(1);
});