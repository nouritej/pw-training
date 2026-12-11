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
    // Étape 1 : préparer l'authentification "Basic".
    // L'API attend "email:motdepasse" encodé en base64,
    // envoyé dans l'en-tête Authorization sous la forme "Basic <token>".
    const token = Buffer.from(`${email}:${password}`).toString("base64");

    // Ancienne version : vérification manuelle du statut de la réponse
    // const response = await this.request.delete("/api/basket/", {
    //   headers: { Authorization: `Basic ${token}` },
    // });
    // expect(response.ok()).toBeTruthy();

    // Étape 2 : supprimer le panier de l'utilisateur.
    // - DELETE /api/basket/ supprime le panier en cours ; le site en recrée un vide.
    // - On passe par la fixture request (isolée du navigateur) : pas besoin des cookies
    //   du navigateur, l'en-tête Authorization suffit pour savoir de quel compte il s'agit.
    // - failOnStatusCode : la requête lève une erreur si le statut n'est pas 2xx/3xx
    //   (ex. mauvais identifiants), donc pas besoin de vérifier la réponse nous-mêmes.
    await this.request.delete("/api/basket/", {
      headers: { Authorization: `Basic ${token}` },
      failOnStatusCode: true,
    });
  }
}
