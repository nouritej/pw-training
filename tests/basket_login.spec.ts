import { test, expect } from '../support/fixtures';

const PASSWORD = 'Pw!Secret12345';
const PRODUCT_1 = 'the-hitchhikers-guide-to-the-galaxy_4';
const PRODUCT_2 = 'neuromancer_2';

// Chaque test crée son propre compte : le panier est stocké côté serveur,
// partager un compte entre tests parallèles (3 navigateurs) les ferait interférer.
let email: string;

// Scénarios longs (inscription + 2 connexions) sur un serveur serverless lent
test.slow();

test.beforeEach(async ({ page, loginPage }, testInfo) => {
  email = `pw_${Date.now()}_${testInfo.workerIndex}_${testInfo.retry}@test.test`;
  await loginPage.register(email, PASSWORD);
  await expect(page.getByRole('button', { name: email })).toBeVisible();
  // Déconnexion pour démarrer chaque scénario par "On se connecte"
  await loginPage.logout();
});

test('récupération du panier au login', async ({ loginPage, homePage, productPage }) => {
  // On se connecte
  await loginPage.goto();
  await loginPage.login(email, PASSWORD);
  await homePage.expectLoggedIn(email);

  // J'ajoute 1 produit au panier
  await productPage.goto(PRODUCT_1);
  await productPage.addToBasket();
  await productPage.expectBasketCount(1);

  // Je me déconnecte -> le panier est vide
  await loginPage.logout();
  await productPage.expectEmtpyBasket();

  // Je me reconnecte -> le panier contient 1 produit
  await loginPage.goto();
  await loginPage.login(email, PASSWORD);
  await homePage.expectLoggedIn(email);
  await productPage.expectBasketCount(1);
});

test('fusion de panier au login', async ({ loginPage, homePage, productPage }) => {
  // On se connecte
  await loginPage.goto();
  await loginPage.login(email, PASSWORD);
  await homePage.expectLoggedIn(email);

  // J'ajoute 1 produit au panier
  await productPage.goto(PRODUCT_1);
  await productPage.addToBasket();
  await productPage.expectBasketCount(1);

  // Je me déconnecte -> le panier est vide
  await loginPage.logout();
  await productPage.expectEmtpyBasket();

  // J'ajoute un produit (en tant qu'anonyme)
  await productPage.goto(PRODUCT_2);
  await productPage.addToBasket();
  await productPage.expectBasketCount(1);

  // Je me reconnecte -> le panier contient 2 produits
  await loginPage.goto();
  await loginPage.login(email, PASSWORD);
  await homePage.expectLoggedIn(email);
  await productPage.expectBasketCount(2);
});
