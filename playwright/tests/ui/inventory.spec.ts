import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';

// These run in the "authenticated" project, which reuses the storageState
// saved by auth.setup.ts - no login step needed in the test body itself.
test.describe('Inventory', () => {
  test.beforeEach(async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.goto();
    // An empty list is trivially "sorted", so make sure the grid is there.
    await expect(inventory.items).toHaveCount(6);
  });

  // The passing counterpart to known-bug.spec.ts.
  test('every product shows its own image', async ({ page }) => {
    const imageSrcs = await new InventoryPage(page).getItemImageSrcs();
    expect(new Set(imageSrcs).size).toBe(6);
  });

  test('sorting by price low-to-high orders items correctly', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('lohi');

    const prices = await inventory.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('sorting by price high-to-low orders items correctly', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('hilo');

    const prices = await inventory.getItemPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });

  test('sorting by name Z-to-A orders items correctly', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('za');

    const names = await inventory.getItemNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('adding an item to the cart updates the cart badge', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addToCart('sauce-labs-backpack');

    await expect(inventory.cartBadge).toHaveText('1');
  });

  test('adding multiple items accumulates the cart badge count', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addToCart('sauce-labs-backpack');
    await inventory.addToCart('sauce-labs-bike-light');

    await expect(inventory.cartBadge).toHaveText('2');
  });
});
