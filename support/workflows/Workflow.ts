import { Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";

export class Workflow {
  // state (properties)

  readonly page: Page;
  readonly loginPage: LoginPage;
  readonly homePage: HomePage;

  // constructor

  constructor(page: Page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.homePage = new HomePage(page);
  }

  // behaviors (methods)

  // Se connecte et vérifie que l'utilisateur est bien connecté
  async login(email: string, password: string) {
    await this.loginPage.goto();
    await this.loginPage.login(email, password);
    await this.homePage.expectLoggedIn(email);
  }
}
