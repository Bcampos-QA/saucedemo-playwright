import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

    async open() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
    await this.page.waitForURL(/cart/);
  }

  itemName() {
    return this.page.locator('[data-test="inventory-item-name"]');
  }
}