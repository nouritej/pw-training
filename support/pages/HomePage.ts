import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
  // state (properties)

  readonly page: Page;

  // constructor

  constructor(page: Page) {
    this.page = page;
  }

  // behaviors (methods)

  async goto() {
    await this.page.goto("");
  }

  async expectLoggedIn(email: string) {
    await expect(this.page.getByRole('heading', { name: 'Tous les produits' })).toBeVisible();
    await expect(this.page.getByText('Bienvenue')).toBeVisible();

    // -> L'adresse email doit apparaître en haut de la page
    await expect(this.page.getByRole('button', { name: ` ${email}` })).toBeVisible();
  }
}