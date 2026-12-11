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

// Ancienne version : vidage du panier par l'interface (connexion -> vider -> déconnexion)
// test.beforeEach(async ({ loginPage, workflow, basketPage }) => {
//   // On part d'un panier vide : le compte peut avoir gardé des produits d'un run précédent
//   await workflow.login(EMAIL, PASSWORD);
//   await basketPage.empty();
//   await loginPage.logout();
// });

// Nouvelle version : vidage du panier par l'API (DELETE /api/basket/), plus rapide
test.beforeEach(async ({ basketPage }) => {
  // On part d'un panier vide : le compte peut avoir gardé des produits d'un run précédent
  await basketPage.emptyViaApi(EMAIL, PASSWORD);
});

test('récupération du panier au login (utilisateur existant)', async ({ loginPage, workflow, productPage }) => {
  // On se connecte
  await workflow.login(EMAIL, PASSWORD);

  // J'ajoute 1 produit au panier
  await productPage.goto(PRODUCT_1);
  await productPage.addToBasket();
  await productPage.expectBasketCount(1);

  // Je me déconnecte -> le panier est vide
  await loginPage.logout();
  await productPage.expectEmtpyBasket();

  // Je me reconnecte -> le panier contient 1 produit
  await workflow.login(EMAIL, PASSWORD);
  await productPage.goto(PRODUCT_1);
  await productPage.expectBasketCount(1);
});

test('fusion de panier au login (utilisateur existant)', async ({ loginPage, workflow, productPage }) => {
  // On se connecte
  await workflow.login(EMAIL, PASSWORD);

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
  await workflow.login(EMAIL, PASSWORD);
  await productPage.goto(PRODUCT_1);
  await productPage.expectBasketCount(2);
});
