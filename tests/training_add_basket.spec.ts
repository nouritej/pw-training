import { test, expect } from '@playwright/test';

test('add a product to the cart', async ({ page }) => {
  await page.goto('/catalogue/the-hitchhikers-guide-to-the-galaxy_4/')
  
  // verifier panier vide
  await page.getByRole('button', { name: ' Panier' }).click();
  await expect(page.getByText('Votre panier est vide')).toBeVisible();
   
  //await expect(page.getByRole('button', { name: ' Panier' })).toBeVisible();

  await page.getByRole('button', { name: 'Ajouter au panier' }).click();


  // verifier panier mis a jour 
  //await page.getByRole('button', { name: ' Panier (1)' }).click();
  //await expect(page.getByRole('button', { name: ' Panier (1)' })).toBeVisible();
   const banner = page.getByRole('banner');
   const cartbutton = banner.getByRole('button', {name: 'Panier'});
  await expect(cartbutton).toContainText('(1)');

})
test('login', async ({ page }) => {
  await page.goto('')
  await page.getByRole('button', { name: ' Panier' }).click();

})

