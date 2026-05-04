# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: marketplace.spec.js >> Marketplace Flow >> should allow user to navigate to marketplace and add an item to cart
- Location: tests\marketplace.spec.js:4:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://localhost:5173/", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - link "Digital Arboretum" [ref=e7]:
            - /url: /
          - generic [ref=e8]:
            - link "Home" [ref=e9]:
              - /url: /
            - link "Marketplace" [ref=e10]:
              - /url: /marketplace
            - link "Sustainability" [ref=e11]:
              - /url: /sustainability
            - link "Mandi Prices" [ref=e12]:
              - /url: /mandi-prices
            - link "Sell Produce" [ref=e13]:
              - /url: /farmer/register
        - generic [ref=e14]:
          - link "Checkout" [ref=e16]:
            - /url: /checkout
            - text: shopping_cart
          - button "Sign In" [ref=e17]
    - main [ref=e18]:
      - generic [ref=e19]:
        - img "Organic farm landscape" [ref=e21]
        - generic [ref=e23]:
          - generic [ref=e24]: Direct from the source
          - heading "Fresh from Farm to Your Home" [level=1] [ref=e25]
          - paragraph [ref=e26]: By-passing traditional middlemen to bring you the highest quality organic produce at prices that support local growers directly.
          - generic [ref=e27]:
            - link "Shop Now" [ref=e28]:
              - /url: /marketplace
            - link "Sell Your Produce" [ref=e29]:
              - /url: /farmer/register
      - generic [ref=e31]:
        - generic [ref=e32]:
          - generic [ref=e33]:
            - heading "Today's Harvest" [level=2] [ref=e34]
            - paragraph [ref=e35]: Real-time market price comparison for transparent shopping.
          - button "View All arrow_forward" [ref=e36]:
            - text: View All
            - generic [ref=e37]: arrow_forward
        - generic [ref=e38]:
          - generic [ref=e39]:
            - button [ref=e40]:
              - img [ref=e41]
            - generic [ref=e43]:
              - img "Bhut Jolokia Spices" [ref=e44]
              - generic [ref=e45]: In Stock
              - button "Add to Cart" [ref=e47]
            - heading "Bhut Jolokia Spices" [level=3] [ref=e48]
            - paragraph [ref=e49]: "Farm: Rajesh Kumar"
            - generic [ref=e50]:
              - generic [ref=e51]:
                - generic [ref=e52]: Market Price
                - generic [ref=e53]: ₹500.00/packet
              - generic [ref=e54]:
                - generic [ref=e55]: Mandi Price
                - generic [ref=e56]: ₹650.00/packet
                - generic [ref=e57]: Save 23%
          - generic [ref=e58]:
            - button [ref=e59]:
              - img [ref=e60]
            - generic [ref=e62]:
              - img "Pure Cow Ghee" [ref=e63]
              - generic [ref=e64]: In Stock
              - button "Add to Cart" [ref=e66]
            - heading "Pure Cow Ghee" [level=3] [ref=e67]
            - paragraph [ref=e68]: "Farm: Rajesh Kumar"
            - generic [ref=e69]:
              - generic [ref=e70]:
                - generic [ref=e71]: Market Price
                - generic [ref=e72]: ₹1800.00/kg
              - generic [ref=e73]:
                - generic [ref=e74]: Mandi Price
                - generic [ref=e75]: ₹2100.00/kg
                - generic [ref=e76]: Save 14%
          - generic [ref=e77]:
            - button [ref=e78]:
              - img [ref=e79]
            - generic [ref=e81]:
              - img "Whole Wheat Grains" [ref=e82]
              - generic [ref=e83]: In Stock
              - button "Add to Cart" [ref=e85]
            - heading "Whole Wheat Grains" [level=3] [ref=e86]
            - paragraph [ref=e87]: "Farm: Rajesh Kumar"
            - generic [ref=e88]:
              - generic [ref=e89]:
                - generic [ref=e90]: Market Price
                - generic [ref=e91]: ₹45.00/kg
              - generic [ref=e92]:
                - generic [ref=e93]: Mandi Price
                - generic [ref=e94]: ₹52.00/kg
                - generic [ref=e95]: Save 13%
          - generic [ref=e96]:
            - button [ref=e97]:
              - img [ref=e98]
            - generic [ref=e100]:
              - img "Fresh Spinach" [ref=e101]
              - generic [ref=e102]: In Stock
              - button "Add to Cart" [ref=e104]
            - heading "Fresh Spinach" [level=3] [ref=e105]
            - paragraph [ref=e106]: "Farm: Rajesh Kumar"
            - generic [ref=e107]:
              - generic [ref=e108]:
                - generic [ref=e109]: Market Price
                - generic [ref=e110]: ₹40.00/kg
              - generic [ref=e111]:
                - generic [ref=e112]: Mandi Price
                - generic [ref=e113]: ₹55.00/kg
                - generic [ref=e114]: Save 27%
          - generic [ref=e115]:
            - button [ref=e116]:
              - img [ref=e117]
            - generic [ref=e119]:
              - img "Organic Alphonso Mangoes" [ref=e120]
              - generic [ref=e121]: In Stock
              - button "Add to Cart" [ref=e123]
            - heading "Organic Alphonso Mangoes" [level=3] [ref=e124]
            - paragraph [ref=e125]: "Farm: Rajesh Kumar"
            - generic [ref=e126]:
              - generic [ref=e127]:
                - generic [ref=e128]: Market Price
                - generic [ref=e129]: ₹1200.00/dozen
              - generic [ref=e130]:
                - generic [ref=e131]: Mandi Price
                - generic [ref=e132]: ₹1500.00/dozen
                - generic [ref=e133]: Save 20%
      - generic [ref=e134]:
        - generic [ref=e135]:
          - heading "Transparent Direct Trade" [level=2] [ref=e136]
          - paragraph [ref=e137]: We've built a bridge between the soil and your table. No intermediaries, no hidden costs.
        - generic [ref=e138]:
          - generic [ref=e139]:
            - generic [ref=e141]: agriculture
            - heading "Farmer lists" [level=3] [ref=e142]
            - paragraph [ref=e143]: Growers list their harvest directly from the field with real-time pricing and quality logs.
          - generic [ref=e144]:
            - generic [ref=e146]: shopping_basket
            - heading "Consumer orders" [level=3] [ref=e147]
            - paragraph [ref=e148]: Browse freshly harvested produce and place orders directly with the farms of your choice.
          - generic [ref=e149]:
            - generic [ref=e151]: local_shipping
            - heading "Direct Delivery" [level=3] [ref=e152]
            - paragraph [ref=e153]: Our logistics partners pick up from the farm and deliver to your doorstep within 24 hours.
      - generic [ref=e155]:
        - generic [ref=e156]:
          - img "Farmer in field" [ref=e157]
          - generic [ref=e158]:
            - paragraph [ref=e159]: "\"Digital Arboretum increased our farm income by 40% by cutting out wholesale agents. Our customers finally know our name.\""
            - text: Ananya Sharma
            - generic [ref=e160]: Green Valley Organics
        - generic [ref=e161]:
          - heading "Roots of Trust in Every Community" [level=2] [ref=e162]
          - generic [ref=e163]:
            - generic [ref=e164]:
              - generic [ref=e165]:
                - generic [ref=e166]: star
                - generic [ref=e167]: star
                - generic [ref=e168]: star
                - generic [ref=e169]: star
                - generic [ref=e170]: star
              - paragraph [ref=e171]: "\"The quality of the tomatoes we received was restaurant-grade. You can taste the difference when it's picked same-day.\""
              - text: — David Chen, Home Cook
            - generic [ref=e172]:
              - generic [ref=e173]:
                - generic [ref=e174]: star
                - generic [ref=e175]: star
                - generic [ref=e176]: star
                - generic [ref=e177]: star
                - generic [ref=e178]: star
              - paragraph [ref=e179]: "\"Transparent pricing is a game changer. I love seeing exactly what the farmer gets versus what I pay.\""
              - text: — Sarah Miller, Sustainability Advocate
      - generic [ref=e181]:
        - heading "Start Eating Better Today" [level=2] [ref=e184]
        - paragraph [ref=e185]: Join 15,000+ families supporting local sustainable agriculture.
        - generic [ref=e186]:
          - textbox "Enter your email" [ref=e187]
          - button "Subscribe" [ref=e188]
    - contentinfo [ref=e189]:
      - generic [ref=e190]:
        - generic [ref=e191]:
          - generic [ref=e192]: Digital Arboretum
          - paragraph [ref=e193]: Cultivating a direct future for agriculture. Connecting earth's finest growers with conscious consumers globally.
        - generic [ref=e194]:
          - generic [ref=e195]: Marketplace
          - link "How it Works" [ref=e196]:
            - /url: /
          - link "Sell Your Produce" [ref=e197]:
            - /url: /farmer/register
          - link "Sustainability" [ref=e198]:
            - /url: /sustainability
        - generic [ref=e199]:
          - generic [ref=e200]: Support
          - link "Privacy Policy" [ref=e201]:
            - /url: /
          - link "Contact Support" [ref=e202]:
            - /url: /support
          - generic [ref=e203]:
            - generic [ref=e204]: rss_feed
            - generic [ref=e205]: public
            - generic [ref=e206]: groups
      - paragraph [ref=e208]: © 2026 Digital Arboretum Marketplace
  - iframe [ref=e209]:
    
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Marketplace Flow', () => {
  4  |   test('should allow user to navigate to marketplace and add an item to cart', async ({ page }) => {
  5  |     // 1. Visit the home page
> 6  |     await page.goto('/');
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  7  |     
  8  |     // 2. Navigate to Marketplace
  9  |     const marketplaceLink = page.getByRole('link', { name: /Marketplace/i });
  10 |     await expect(marketplaceLink).toBeVisible();
  11 |     await marketplaceLink.click();
  12 |     
  13 |     // 3. Verify on Marketplace page
  14 |     await expect(page).toHaveURL(/\/marketplace/);
  15 |     await expect(page.getByRole('heading', { name: /Fresh Harvest/i })).toBeVisible();
  16 |     
  17 |     // 4. Find the first product and add it to cart
  18 |     // Hover first because the button is only visible on hover
  19 |     const firstProduct = page.locator('.group').first();
  20 |     await firstProduct.hover();
  21 |     
  22 |     const addToCartButton = firstProduct.getByRole('button', { name: /Add to Cart/i });
  23 |     await addToCartButton.click({ force: true });
  24 |     
  25 |     // 5. Navigate to Checkout/Cart
  26 |     const cartLink = page.getByRole('link', { name: /Checkout/i }).first();
  27 |     // Wait for potential cart update animations
  28 |     await page.waitForTimeout(1000); 
  29 |     await cartLink.click();
  30 |     
  31 |     // 6. Verify items in checkout
  32 |     await expect(page).toHaveURL(/\/checkout/);
  33 |     await expect(page.getByRole('heading', { name: /Secure Checkout/i })).toBeVisible();
  34 |     
  35 |     // 7. Verify at least one item is in the cart
  36 |     // Based on the Checkout component, there should be an "Order Summary" section
  37 |     await expect(page.getByText(/Order Summary/i)).toBeVisible();
  38 |   });
  39 | 
  40 |   test('should have a functional navbar', async ({ page }) => {
  41 |     await page.goto('/');
  42 |     
  43 |     // Specifically look for navigation links within the <nav> element to avoid duplicates in footer
  44 |     const nav = page.locator('nav');
  45 |     const navLinks = ['Marketplace', 'Sustainability', 'Sell Produce'];
  46 |     for (const linkText of navLinks) {
  47 |        const link = nav.getByRole('link', { name: new RegExp(linkText, 'i') });
  48 |        await expect(link).toBeVisible();
  49 |     }
  50 |   });
  51 | });
  52 | 
```