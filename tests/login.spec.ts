import { test } from '../support/fixtures';

// test('Login to account', async ({ loginPage }) => {
  
//   await loginPage.goto('');

//   await loginPage.gotoConnexion();
//   await loginPage.loginAccount('nouha@test.fr','nouhanouha');

//   await loginPage.expecLoginPage();
// });

test.beforeAll(async () => {
  // register account
})

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
})

test('login success', async ({ loginPage, homePage }) => {
  await loginPage.expectLoaded();

  await loginPage.login('tom@test.test', 'tom@test.test');

  await homePage.expectLoggedIn('tom@test.test');
});
