import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {

  // state (properties)

  readonly page: Page;

  // constructor

  constructor(page: Page) {
    this.page = page;
  }

  // Essaie perso
//   async goto(p0: string) {
//     await this.page.goto('');
//     await expect(this.page.getByRole('link', { name: ' Compte' })).toBeVisible();
//   }
//   async gotoConnexion() {
//     await this.page.getByRole('link', { name: ' Compte' }).click();
//     await expect(this.page.locator('h2')).toContainText('Connexion');
//   }
//   async loginAccount(email: string, mdp:string) {
//     await this.page.getByRole('textbox', { name: 'Adresse électronique *' }).fill(email);
//     await this.page.getByRole('textbox', { name: 'Mot de passe *' }).fill(mdp);
//     await this.page.getByRole('button', { name: 'Connexion' }).click();
// }
//   async expecLoginPage() {
//     await expect(this.page.getByRole('heading',{name:'Tous les produits'})).toBeVisible();
//     await expect(this.page.getByText('Bienvenue')).toBeVisible();
//     await expect(this.page.getByRole('button', { name: ' nouha@test.fr' })).toBeVisible();
//   }

// Correction
  async goto() {
    await this.page.goto("/accounts/login/");
  }

  async expectLoaded() {
    await expect(
      this.page.getByRole("heading", { name: "Connexion" }),
    ).toBeVisible();
  }

  async login(email:string, password:string) {
    await this.page.getByRole('textbox', { name: 'Adresse électronique *' }).fill(email);
    await this.page.getByRole('textbox', { name: 'Mot de passe *' }).fill(password);
    await this.page.getByRole('button', { name: 'Connexion' }).click();
  }

  async register(email: string, password: string) {
    await this.page.goto("/accounts/login/?register");
    const form = this.page.locator("#register_form");
    await form.getByLabel("Adresse électronique").fill(email);
    await form.getByLabel("Mot de passe", { exact: true }).fill(password);
    await form.getByLabel("Confirmez le mot de passe").fill(password);
    await form.getByRole("button", { name: "Inscription" }).click();
  }

  // Ancienne version : déconnexion par l'interface (menu du compte -> "Déconnexion")
  // async logout() {
  //   // Le menu du compte affiche l'email de l'utilisateur connecté
  //   await this.page.locator("#top_page").getByRole("button", { name: "@" }).click();
  //   await this.page.getByRole("link", { name: "Déconnexion" }).click();
  //   await expect(this.page.getByRole("link", { name: "Compte" })).toBeVisible();
  // }

  // Nouvelle version : déconnexion par l'API (DELETE /api/login/).
  // page.request envoie le cookie de session du navigateur, que l'API invalide.
  async logout() {
    // Ancienne version : vérification manuelle du statut de la réponse
    // const response = await this.page.request.delete("/api/login/");
    // expect(response.ok()).toBeTruthy();

    // Étape 1 : demander à l'API de fermer la session.
    // - On passe par page.request : il envoie automatiquement le cookie "sessionid"
    //   du navigateur, l'API sait donc quelle session fermer.
    // - failOnStatusCode : la requête lève une erreur si le statut n'est pas 2xx/3xx,
    //   donc pas besoin de vérifier la réponse nous-mêmes.
    await this.page.request.delete("/api/login/", { failOnStatusCode: true });

    // Étape 2 : recharger une page.
    // La page affichée est encore celle d'avant (où l'on était connecté) :
    // il faut une nouvelle navigation pour voir l'état réel du site.
    await this.page.goto("");

    // Étape 3 : vérifier que la déconnexion a réussi.
    // Quand on est déconnecté, le lien "Compte" remplace l'email dans l'en-tête.
    await expect(this.page.getByRole("link", { name: "Compte" })).toBeVisible();
  }
}