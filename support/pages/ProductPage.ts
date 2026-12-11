import { Page, Locator, expect } from "@playwright/test";

export class ProductPage {

  // state (properties)

  readonly page: Page;

  // constructor

  constructor(page: Page) {
    this.page = page;
  }

  // behaviors (methods)

  async goto(productSlug: string) {
    await this.page.goto(`/catalogue/${productSlug}/`);
  }

  async addToBasket() {
    await this.page
      .locator("#add_to_basket_form")
      .getByRole("button", { name: "Ajouter au panier" })
      .click();
  }

  async expectEmtpyBasket() {
    const banner = this.page.getByRole("banner");
    // Le menu déroulant peut ignorer un clic fait avant le chargement du JS : on réessaie
    await expect(async () => {
      await banner.getByRole("button", { name: "Panier" }).click();
      await expect(this.page.getByText("Votre panier est vide")).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 10_000 });
  }

  async expectBasketCount(count: number) {
    const banner = this.page.getByRole("banner");
    const cartButton = banner.getByRole("button", { name: "Panier" });
    await expect(cartButton).toContainText(`(${count})`);
  }

}