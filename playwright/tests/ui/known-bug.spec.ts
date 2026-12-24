import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';

/**
 * DEFECT: problem_user's product grid renders every item with the same
 * broken image asset instead of each product's own image. Confirmed
 * manually: standard_user shows 6 unique image sources; problem_user
 * shows the same single source repeated 6 times.
 *
 * This uses test.fail() to mark the test as a *known, expected* failure
 * rather than silently skipping it or leaving the suite red. Two benefits
 * over just deleting/skipping the test: the CI report still shows the test
 * ran, and if Sauce Demo ever fixes the bug, this test starts unexpectedly
 * PASSING - which Playwright flags as its own kind of failure, so the fix
 * doesn't go unnoticed.
 *
 * test.fail() is called part-way through the test body on purpose: only the
 * final assertion is the known defect. Anything that goes wrong before that
 * line (login, navigation, an empty grid) is a genuine failure.
 *
 * Runs in the "login" (unauthenticated) project since it needs to log in
 * as problem_user rather than reuse the standard_user session from
 * auth.setup.ts.
 */
test('problem_user sees a duplicate product image defect', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('problem_user', 'secret_sauce');

  // Preconditions. These run BEFORE test.fail() is declared, so if login
  // breaks or the grid never renders, the test fails for real instead of
  // being counted as the "expected" failure.
  const inventory = new InventoryPage(page);
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(inventory.itemImages).toHaveCount(6);

  // From here on, a failure is the known defect.
  test.fail(true, 'Known Sauce Demo seeded bug: problem_user renders a duplicate image for every product');

  const imageSrcs = await inventory.getItemImageSrcs();
  const uniqueSrcs = new Set(imageSrcs);

  // Asserts the CORRECT behavior (each product should have its own image).
  // Combined with test.fail() above, this is expected to fail today.
  expect(uniqueSrcs.size, 'expected each product to have a distinct image').toBe(imageSrcs.length);
});
