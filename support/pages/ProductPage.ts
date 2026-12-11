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
    await this.page.getByRole("button", { name: " Panier" }).click();
    await expect(this.page.getByText("Votre panier est vide")).toBeVisible();
  }

  async expectBasketCount(count: number) {
    const banner = this.page.getByRole("banner");
    const cartButton = banner.getByRole("button", { name: "Panier" });
    await expect(cartButton).toContainText(`(${count})`);
  }

}