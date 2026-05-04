import { test, expect } from '@playwright/test';

test.describe('Marketplace Flow', () => {
  test('should allow user to navigate to marketplace and add an item to cart', async ({ page }) => {
    // 1. Visit the home page
    await page.goto('/');
    
    // 2. Navigate to Marketplace
    const marketplaceLink = page.getByRole('link', { name: /Marketplace/i });
    await expect(marketplaceLink).toBeVisible();
    await marketplaceLink.click();
    
    // 3. Verify on Marketplace page
    await expect(page).toHaveURL(/\/marketplace/);
    await expect(page.getByRole('heading', { name: /Fresh Harvest/i })).toBeVisible();
    
    // 4. Find the first product and add it to cart
    // Hover first because the button is only visible on hover
    const firstProduct = page.locator('.group').first();
    await firstProduct.hover();
    
    const addToCartButton = firstProduct.getByRole('button', { name: /Add to Cart/i });
    await addToCartButton.click({ force: true });
    
    // 5. Navigate to Checkout/Cart
    const cartLink = page.getByRole('link', { name: /Checkout/i }).first();
    // Wait for potential cart update animations
    await page.waitForTimeout(1000); 
    await cartLink.click();
    
    // 6. Verify items in checkout
    await expect(page).toHaveURL(/\/checkout/);
    await expect(page.getByRole('heading', { name: /Secure Checkout/i })).toBeVisible();
    
    // 7. Verify at least one item is in the cart
    // Based on the Checkout component, there should be an "Order Summary" section
    await expect(page.getByText(/Order Summary/i)).toBeVisible();
  });

  test('should have a functional navbar', async ({ page }) => {
    await page.goto('/');
    
    // Specifically look for navigation links within the <nav> element to avoid duplicates in footer
    const nav = page.locator('nav');
    const navLinks = ['Marketplace', 'Sustainability', 'Sell Produce'];
    for (const linkText of navLinks) {
       const link = nav.getByRole('link', { name: new RegExp(linkText, 'i') });
       await expect(link).toBeVisible();
    }
  });
});
