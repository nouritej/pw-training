import { Page, expect } from "@playwright/test";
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

  // Ancienne version : connexion par l'interface (formulaire de connexion)
  // async login(email: string, password: string) {
  //   await this.loginPage.goto();
  //   await this.loginPage.login(email, password);
  //   await this.homePage.expectLoggedIn(email);
  // }

  // Nouvelle version : connexion par l'API (POST /api/login/).
  // page.request partage les cookies avec le navigateur : le cookie de session
  // "sessionid" renvoyé par l'API connecte directement le navigateur.
  async login(email: string, password: string) {
    // Ancienne version : vérification manuelle du statut de la réponse
    // const response = await this.page.request.post("/api/login/", {
    //   data: { username: email, password },
    // });
    // expect(response.ok()).toBeTruthy();

    // Étape 1 : envoyer l'email et le mot de passe à l'API de connexion.
    // - "data" est envoyé en JSON dans le corps de la requête
    //   (l'API attend le champ "username", qui contient ici l'email).
    // - On passe par page.request (et non la fixture request) : la réponse contient
    //   le cookie "sessionid", qui est alors enregistré directement dans le navigateur.
    // - failOnStatusCode : la requête lève une erreur si le statut n'est pas 2xx/3xx
    //   (ex. mauvais mot de passe), donc pas besoin de vérifier la réponse nous-mêmes.
    await this.page.request.post("/api/login/", {
      data: { username: email, password },
      failOnStatusCode: true,
    });

    // Étape 2 : recharger une page.
    // La page affichée ne sait pas encore que le navigateur a reçu le cookie :
    // il faut une nouvelle navigation pour que le site lise ce cookie.
    // C'est aussi à ce moment que le site fusionne le panier anonyme avec celui du compte.
    // await this.homePage.goto();

    // Étape 3 : vérifier que la connexion a réussi.
    // Quand on est connecté, l'email de l'utilisateur apparaît dans l'en-tête.
    // (On ne vérifie pas le message "Bienvenue" : il n'apparaît qu'après
    // une connexion par le formulaire.)
    // await expect(this.page.getByRole("button", { name: email })).toBeVisible();
  }
}
