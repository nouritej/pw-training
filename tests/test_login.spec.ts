import { test, expect } from '@playwright/test';

test('login sucsess', async ({ page }) => {
  // verifier l'acces au site
  await page.goto('');
  await expect(page.getByRole('link', { name: ' Compte' })).toBeVisible();
  
// acceder a la page de connexion
  await page.getByRole('link', { name: ' Compte' }).click();
  await expect(page.locator('h2')).toContainText('Connexion');
// remplir le champ login
await page.getByLabel('Adresse électronique').pressSequentially('nouha@test.fr', { delay: 100 });
 // await page.getByRole('textbox', { name: 'Adresse électronique *' }).fill('nouha@test.fr');
// remplir le champ mdp
  await page.getByRole('textbox', { name: 'Mot de passe *' }).fill('nouhanouha');
// appuyer sur le bouton connexion
  await page.getByRole('button', { name: 'Connexion' }).click();
// je suis rediré vers la page d'acceuil
await expect(page.getByRole('heading',{name:'Tous les produits'})).toBeVisible();
await expect(page.getByText('Bienvenue')).toBeVisible();
// verifier que la connexion est reussi et acceder au compte
  await expect(page.getByRole('button', { name: ' nouha@test.fr' })).toBeVisible();
});