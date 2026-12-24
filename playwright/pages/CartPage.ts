import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  removeButton(itemSlug: string): Locator {
    return this.page.locator(`[data-test="remove-${itemSlug}"]`);
  }

  async removeItem(itemSlug: string) {
    await this.removeButton(itemSlug).click();
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }
}
