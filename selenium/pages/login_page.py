"""Login page POM for saucedemo.com."""

from selenium.webdriver.common.by import By
from .base_page import BasePage


class LoginPage(BasePage):
    # Locators
    USERNAME_INPUT  = (By.ID, "user-name")
    PASSWORD_INPUT  = (By.ID, "password")
    LOGIN_BUTTON    = (By.ID, "login-button")
    ERROR_MESSAGE   = (By.CSS_SELECTOR, "[data-test='error']")
    # Either outcome of submitting the form, in one lookup: the inventory
    # page on success or the error banner on rejection.
    LOGIN_SETTLED   = (By.CSS_SELECTOR, "#inventory_container, [data-test='error']")

    def open(self):
        super().open("/")

    def login(self, username: str, password: str):
        self.type_text(*self.USERNAME_INPUT, username)
        self.type_text(*self.PASSWORD_INPUT, password)
        # Same native-first click as the rest of the suite (case study 01),
        # and it returns only once the page has reacted, so callers can
        # assert on the URL or the error without racing the redirect.
        self.click_until(self.LOGIN_BUTTON, self.LOGIN_SETTLED)

    def get_error_message(self) -> str:
        return self.get_text(*self.ERROR_MESSAGE)

    def is_error_displayed(self) -> bool:
        return self.is_visible(*self.ERROR_MESSAGE)
