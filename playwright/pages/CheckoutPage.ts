import { type Page, type Locator } from '@playwright/test';

/**
 * Covers all three Sauce Demo checkout steps (info form -> overview -> complete).
 * They're one user journey, so one page object models the whole flow rather
 * than splitting into three classes for what's really a single logical task.
 */
export class CheckoutPage {
  readonly page: Page;
  // Step one: customer info
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;
  // Step two: overview
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  // Step three: complete
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  async fillInfo(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToOverview() {
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  /** Amounts from the overview step, e.g. "Item total: $29.99" -> 29.99. */
  async getAmounts(): Promise<{ subtotal: number; tax: number; total: number }> {
    const amount = async (label: Locator) =>
      parseFloat(((await label.textContent()) ?? '').split('$')[1]);
    return {
      subtotal: await amount(this.subtotalLabel),
      tax: await amount(this.taxLabel),
      total: await amount(this.totalLabel),
    };
  }
}
