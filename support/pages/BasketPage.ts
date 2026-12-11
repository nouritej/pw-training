import { Page, expect } from "@playwright/test";

export class BasketPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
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
}
