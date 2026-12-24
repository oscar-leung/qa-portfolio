"""
Test Suite: Inventory / Product listing — saucedemo.com
Tests sorting, add-to-cart, and cart badge count.
"""

from pages.inventory_page import InventoryPage


class TestInventory:

    def test_inventory_page_loads_six_products(self, logged_in_driver):
        """Inventory page should show 6 products by default."""
        inv = InventoryPage(logged_in_driver)
        names = inv.get_item_names()
        assert len(names) == 6, f"Expected 6 products, got {len(names)}"

    def test_sort_by_name_az(self, logged_in_driver):
        """Products sort A→Z correctly."""
        inv = InventoryPage(logged_in_driver)
        inv.sort_by("az")
        names = inv.get_item_names()
        assert len(names) == 6, f"Expected 6 products, got {len(names)}"
        assert names == sorted(names), "Products should be sorted A→Z"

    def test_sort_by_name_za(self, logged_in_driver):
        """Products sort Z→A correctly."""
        inv = InventoryPage(logged_in_driver)
        inv.sort_by("za")
        names = inv.get_item_names()
        assert len(names) == 6, f"Expected 6 products, got {len(names)}"
        assert names == sorted(names, reverse=True), "Products should be sorted Z→A"

    def test_sort_by_price_low_to_high(self, logged_in_driver):
        """Products sort by price ascending correctly."""
        inv = InventoryPage(logged_in_driver)
        inv.sort_by("lohi")
        prices = inv.get_item_prices()
        assert len(prices) == 6, f"Expected 6 prices, got {len(prices)}"
        assert prices == sorted(prices), "Prices should be sorted low → high"

    def test_sort_by_price_high_to_low(self, logged_in_driver):
        """Products sort by price descending correctly."""
        inv = InventoryPage(logged_in_driver)
        inv.sort_by("hilo")
        prices = inv.get_item_prices()
        assert len(prices) == 6, f"Expected 6 prices, got {len(prices)}"
        assert prices == sorted(prices, reverse=True), "Prices should be sorted high → low"

    def test_add_single_item_button_changes_to_remove(self, logged_in_driver):
        """After adding an item, its button changes to 'Remove'."""
        inv = InventoryPage(logged_in_driver)
        inv.add_item_to_cart("Sauce Labs Backpack")
        text = inv.get_item_button_text("Sauce Labs Backpack")
        assert text == "Remove", f"Expected 'Remove' button, got: '{text}'"

    def test_add_multiple_items_updates_cart_badge(self, logged_in_driver):
        """Adding two items shows badge count of 2."""
        inv = InventoryPage(logged_in_driver)
        inv.add_item_to_cart("Sauce Labs Backpack")
        inv.add_item_to_cart("Sauce Labs Bike Light")
        assert inv.get_cart_count() == 2, "Cart badge should show 2 after adding two items"
