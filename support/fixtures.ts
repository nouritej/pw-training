
import { test as base } from "@playwright/test";
import { ProductPage } from "./pages/ProductPage";
import { LoginPage } from "./pages/LoginPage";
import { HomePage } from "./pages/HomePage";
import { BasketPage } from "./pages/BasketPage";
import { Workflow } from "./workflows/Workflow";

interface CustomFixtures {

  productPage: ProductPage;
  loginPage: LoginPage;
  homePage: HomePage;
  basketPage: BasketPage;

  // workflows
  workflow: Workflow;

  // list other custom fixtures here
}

const test = base.extend<CustomFixtures>({
  
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  basketPage: async ({ page, request }, use) => {
    await use(new BasketPage(page, request));
  },

  // workflows
  workflow: async ({ page }, use) => {
    await use(new Workflow(page));
  },

  // define other custom fixtures here
});

export { test };
export { expect } from "@playwright/test";