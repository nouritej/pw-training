import { test } from '../support/fixtures';

// Utilisateur existant (pas de création de compte)
const EMAIL = 'nouha@test.fr';
const PASSWORD = 'nouhanouha';
const PRODUCT_1 = 'the-hitchhikers-guide-to-the-galaxy_4';
const PRODUCT_2 = 'neuromancer_2';

// Les deux tests partagent le même compte (et donc le même panier côté serveur) :
// ils doivent s'exécuter l'un après l'autre.
test.describe.configure({ mode: 'serial' });

// Scénarios longs sur un serveur serverless lent
test.setTimeout(180_000);

test.beforeEach(async ({ loginPage, homePage, basketPage }) => {
  // On part d'un panier vide : le compte peut avoir gardé des produits d'un run précédent
  await loginPage.goto();
  await loginPage.login(EMAIL, PASSWORD);
  await homePage.expectLoggedIn(EMAIL);
  await basketPage.empty();
  await loginPage.logout();
});

test('récupération du panier au login (utilisateur existant)', async ({ loginPage, homePage, productPage }) => {
  // On se connecte
  await loginPage.goto();
  await loginPage.login(EMAIL, PASSWORD);
  await homePage.expectLoggedIn(EMAIL);

  // J'ajoute 1 produit au panier
  await productPage.goto(PRODUCT_1);
  await productPage.addToBasket();
  await productPage.expectBasketCount(1);

  // Je me déconnecte -> le panier est vide
  await loginPage.logout();
  await productPage.expectEmtpyBasket();

  // Je me reconnecte -> le panier contient 1 produit
  await loginPage.goto();
  await loginPage.login(EMAIL, PASSWORD);
  await homePage.expectLoggedIn(EMAIL);
  await productPage.expectBasketCount(1);
});

test('fusion de panier au login (utilisateur existant)', async ({ loginPage, homePage, productPage }) => {
  // On se connecte
  await loginPage.goto();
  await loginPage.login(EMAIL, PASSWORD);
  await homePage.expectLoggedIn(EMAIL);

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
  await loginPage.login(EMAIL, PASSWORD);
  await homePage.expectLoggedIn(EMAIL);
  await productPage.expectBasketCount(2);
});
