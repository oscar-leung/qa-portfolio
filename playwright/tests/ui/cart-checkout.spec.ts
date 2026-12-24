import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.describe('Cart', () => {
  test('removing an item from the cart empties it', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.goto();
    await inventory.addToCart('sauce-labs-backpack');
    await inventory.goToCart();

    const cart = new CartPage(page);
    await expect(cart.cartItems).toHaveCount(1);

    await cart.removeItem('sauce-labs-backpack');
    await expect(cart.cartItems).toHaveCount(0);
    await expect(inventory.cartBadge).toHaveCount(0);
  });
});

test.describe('Checkout', () => {
  const missingFieldCases: { field: string; info: [string, string, string] }[] = [
    { field: 'First Name', info: ['', 'Leung', '95618'] },
    { field: 'Last Name', info: ['Oscar', '', '95618'] },
    { field: 'Postal Code', info: ['Oscar', 'Leung', ''] },
  ];

  for (const { field, info } of missingFieldCases) {
    test(`submitting the info form without ${field} is rejected`, async ({ page }) => {
      const inventory = new InventoryPage(page);
      await inventory.goto();
      await inventory.addToCart('sauce-labs-backpack');
      await inventory.goToCart();
      await new CartPage(page).goToCheckout();

      const checkout = new CheckoutPage(page);
      await checkout.fillInfo(...info);
      await checkout.continueToOverview();

      await expect(checkout.errorMessage).toHaveText(`Error: ${field} is required`);
    });
  }

  test('a full checkout completes and shows the confirmation screen', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.goto();
    await inventory.addToCart('sauce-labs-backpack');
    await inventory.goToCart();
    await new CartPage(page).goToCheckout();

    const checkout = new CheckoutPage(page);
    await checkout.fillInfo('Oscar', 'Leung', '95618');
    await checkout.continueToOverview();

    await expect(checkout.totalLabel).toContainText('Total: $');
    const { subtotal, tax, total } = await checkout.getAmounts();
    expect(subtotal).toBeGreaterThan(0);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkout.finish();
    await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
  });
});
