import { Page, APIRequestContext, expect } from "@playwright/test";

export class BasketPage {
  readonly page: Page;
  readonly request: APIRequestContext;

  constructor(page: Page, request: APIRequestContext) {
    this.page = page;
    this.request = request;
  }

  async goto() {
    await this.page.goto("/basket/");
  }

  // Vide le panier en cliquant sur "Enlever" pour chaque ligne
  async empty() {
    await this.goto();
    const removeLinks = this.page.getByRole("link", { name: "Enlever" });
    while ((await removeLinks.count()) > 0) {
      const before = await removeLinks.count();
      await removeLinks.first().click();
      await expect(removeLinks).toHaveCount(before - 1);
    }
    await expect(this.page.getByText("Votre panier est vide").first()).toBeVisible();
  }

  // Ancienne version : vide le panier via l'API avec this.page.request (partage les cookies du navigateur)
  // async emptyViaApi(email: string, password: string) {
  //   const token = Buffer.from(`${email}:${password}`).toString("base64");
  //   const response = await this.page.request.delete("/api/basket/", {
  //     headers: { Authorization: `Basic ${token}` },
  //   });
  //   expect(response.ok()).toBeTruthy();
  // }

  // Nouvelle version : utilise la fixture "request" (isolée du navigateur, ses propres cookies)
  async emptyViaApi(email: string, password: string) {
    const token = Buffer.from(`${email}:${password}`).toString("base64");
    const response = await this.request.delete("/api/basket/", {
      headers: { Authorization: `Basic ${token}` },
    });
    expect(response.ok()).toBeTruthy();
  }
}
