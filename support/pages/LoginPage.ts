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

  async logout() {
    // Le menu du compte affiche l'email de l'utilisateur connecté
    await this.page.locator("#top_page").getByRole("button", { name: "@" }).click();
    await this.page.getByRole("link", { name: "Déconnexion" }).click();
    await expect(this.page.getByRole("link", { name: "Compte" })).toBeVisible();
  }
}