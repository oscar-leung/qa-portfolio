"""
Test Suite: Login functionality — saucedemo.com
Tests positive login, negative login, and locked-out user flows.
"""

from pages.base_page import BasePage
from pages.inventory_page import InventoryPage
from pages.login_page import LoginPage


class TestLogin:

    def test_valid_login_redirects_to_inventory(self, driver):
        """Standard user can log in and reaches inventory page."""
        lp = LoginPage(driver)
        lp.open()
        lp.login("standard_user", "secret_sauce")
        InventoryPage(driver).wait_until_loaded()
        assert "inventory" in driver.current_url, \
            f"Expected inventory URL, got: {driver.current_url}"

    def test_invalid_password_shows_error(self, driver):
        """Wrong password shows error message."""
        lp = LoginPage(driver)
        lp.open()
        lp.login("standard_user", "wrong_password")
        assert lp.is_error_displayed(), "Error message should be visible"
        assert "Username and password do not match" in lp.get_error_message()

    def test_locked_out_user_shows_error(self, driver):
        """Locked-out user sees appropriate error."""
        lp = LoginPage(driver)
        lp.open()
        lp.login("locked_out_user", "secret_sauce")
        assert lp.is_error_displayed()
        assert "locked out" in lp.get_error_message().lower()

    def test_empty_username_shows_error(self, driver):
        """Empty username field shows validation error."""
        lp = LoginPage(driver)
        lp.open()
        lp.login("", "secret_sauce")
        assert lp.is_error_displayed()
        assert "Username is required" in lp.get_error_message()

    def test_empty_password_shows_error(self, driver):
        """Empty password field shows validation error."""
        lp = LoginPage(driver)
        lp.open()
        lp.login("standard_user", "")
        assert lp.is_error_displayed()
        assert "Password is required" in lp.get_error_message()

    def test_logout_returns_to_login(self, logged_in_driver):
        """Logged-in user can log out and return to login page."""
        InventoryPage(logged_in_driver).logout()
        LoginPage(logged_in_driver).wait_until_loaded()
        assert "inventory" not in logged_in_driver.current_url, \
            f"Should not be on inventory page after logout, got: {logged_in_driver.current_url}"

    def test_inventory_requires_login(self, driver):
        """Opening the inventory URL while logged out lands on the login page."""
        lp = LoginPage(driver)
        BasePage(driver).open("/inventory.html")
        assert "You can only access '/inventory.html' when you are logged in" \
            in lp.get_error_message()
