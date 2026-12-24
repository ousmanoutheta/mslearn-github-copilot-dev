# Fruit Shop Prototype Instructions

Use the product requirements and wireframes below as the source of truth when changing or extending `LabFiles/06-vibecoding-prototype-app/ShoppingApp`. The app is a client-side HTML, CSS, and vanilla JavaScript prototype. Keep it backend-free; do not add authentication, payment processing, or database integration.

## Current prototype UX requirements

- Use non-blocking in-app toast notifications for add-to-cart, cart update/removal, quantity validation errors, and simulated checkout. Do not use JavaScript `alert()` dialogs or native validation popups. Toasts are accessible through an `aria-live` status region and automatically dismiss after about 4.5 seconds.
- On the ShoppingCart and Checkout pages, provide a **Cancel cart** button while the basket has items. It clears the in-memory and saved cart, updates the navigation badge, and shows in-app feedback.
- After **Process Order**, clear the in-memory and saved basket, remove the order summary from view, disable/hide the order controls, and show an in-page thank-you confirmation that no payment was taken. Hide **Back to cart** and show **Start a new order**, linking to Products.
- Show a cart badge on the ShoppingCart navigation link on all four pages. It displays the sum of cart quantities (at most one decimal place for weighted products), is hidden when the cart is empty, caps the visible count at `99+`, and updates after cart changes and on page load. Keep the link's accessible name in sync with its count.
- Keep the existing left-side navigation behavior and page-specific emojis. Below 600 pixels, center each navigation emoji above its abbreviated label.
- Preserve the PRD's fractional quantities for products sold by weight.

## Product requirements document

# Fruit Shop Prototype — Product Requirements Document

## 1. Product overview

Build a static, client-side shopping prototype for browsing fruit and simulating an order. The app demonstrates a basic shopping flow without connecting to a backend or processing real payments.

**Goal:** Let a shopper browse products, view product details, add items to a cart, adjust quantities, and review a simulated checkout.

## 2. Target audience

Online shoppers interested in ordering fruit. This prototype demonstrates the shopping experience; it is not intended to serve as a production store.

## 3. Scope

### In scope

- Four navigable pages: Products, ProductDetails, ShoppingCart, and Checkout
- A sample catalog of 10 fruit products
- Product quantity selection, cart management, and order summary
- Basic, appealing styling that adapts to desktop and phone screens
- A left-side navigation menu that abbreviates its labels below 600 pixels

### Out of scope

- User accounts or authentication
- Payment processing
- Backend services, databases, or live inventory
- Real order submission or fulfillment

## 4. User stories and use cases

- As a shopper, I want to browse fruit and see its price and image so I can decide what to buy.
- As a shopper, I want to view a product's details before adding it to my cart.
- As a shopper, I want to add products and quantities to my cart, then change or remove them.
- As a shopper, I want to review my items and total before simulating an order.

## 5. Pages and navigation

The navigation menu links to all four pages and stays anchored on the left side of the viewport while page content scrolls, on desktop and phone screens. Use the full labels at widths of 600 pixels and wider; below 600 pixels, keep the menu at the left and abbreviate its labels.

### Products

- Display the product catalog with each product's name, emoji, price per unit, and a quantity selector.
- Provide a way to open each product's details.
- Provide an option to add the selected quantity to the cart.

### ProductDetails

- Display the selected product's name, description, price per unit, and emoji.
- Provide a way to navigate back to Products.
- If no product has been selected, show a helpful prompt and a link to Products.

### ShoppingCart

- Display each cart item's product name, quantity, and line total.
- Allow the shopper to update quantities or remove items.
- Display an empty-cart message when appropriate.

### Checkout

- Display each item, its quantity, price, and the overall total.
- Provide a **Process Order** button. As this is a prototype, processing displays a confirmation only; no payment is taken and no order is sent.

### Navigation behavior

- Navigation links take the shopper to Products, ProductDetails, ShoppingCart, and Checkout.
- Show an emoji beside each full page label: 🍎 Products, 🔍 ProductDetails, 🛒 ShoppingCart, and ✅ Checkout.
- When the viewport is narrower than 600 pixels, abbreviate the navigation labels to **P**, **PD**, **SC**, and **C**, respectively, while keeping each page's emoji visible and centered horizontally in its navigation item.
- Keep abbreviated links usable and provide accessible names or tooltips with their full page names.

## 6. Functional requirements

- Prices are in USD and displayed with two decimal places.
- Each product has a name, description, price, unit, and emoji.
- Adding a product already in the cart increases its cart quantity.
- Cart quantities can be updated or removed. Quantities must be greater than zero; fractional quantities are allowed for products sold by weight.
- A line total is quantity multiplied by the product's price per unit. The cart and checkout totals are the sum of their line totals.
- The selected product is available on ProductDetails after navigating from Products.
- Cart contents persist across page navigation and browser refresh using client-side storage such as `localStorage`.
- **Process Order** displays a simulated confirmation and does not request payment details or contact an external service.

## 7. Sample data and data model

Use a local JavaScript dataset with these 10 products. Prices are illustrative.

| Product | Description | Price per unit | Emoji |
|---|---|---:|:---:|
| Apples | Crisp, sweet apples for snacking or baking. | $2.49 / lb | 🍎 |
| Bananas | Ripe bananas, great for snacks and smoothies. | $0.69 / lb | 🍌 |
| Oranges | Juicy oranges with a bright citrus flavor. | $1.99 / lb | 🍊 |
| Strawberries | Sweet strawberries sold in a one-pound container. | $4.99 / container | 🍓 |
| Grapes | Seedless grapes, sold by the pound. | $3.49 / lb | 🍇 |
| Watermelon | Refreshing watermelon sold by the pound. | $0.79 / lb | 🍉 |
| Pineapple | A whole tropical pineapple. | $3.99 / each | 🍍 |
| Mangoes | Sweet, ripe mangoes sold individually. | $1.49 / each | 🥭 |
| Pears | Juicy pears with a mellow sweetness. | $2.29 / lb | 🍐 |
| Lemons | Tart lemons for cooking and drinks. | $0.79 / each | 🍋 |

Store products and cart state locally in the client. No external image service or live data source is required.

## 8. Visual and interaction requirements

- Use a simple, consistent layout with readable text, clear buttons, and visible prices and totals.
- Make the layout usable on desktop and phone screens; content may reflow or scroll as needed. The styling should be basic rather than fully polished.
- Keep the left navigation anchored on the left at every viewport size; collapse its labels below 600 pixels as specified.
- Display a page-specific emoji in each navigation item; center the emoji horizontally when the navigation is collapsed.
- Use product emojis as product images; no external image service is required.
- Provide clear feedback when an item is added, removed, or an order is simulated.

## 9. Technical requirements

- Implement with HTML, CSS, and vanilla JavaScript.
- The app is client-side only and uses the local sample dataset.
- Do not require a backend, build step, authentication, payment integration, or database.
- Organize files simply (for example, `index.html`, `styles.css`, and `app.js`) and include instructions for opening the prototype in a browser.

## 10. Acceptance criteria

- The navigation menu links to all four pages.
- The navigation remains on the left side while page content scrolls, in expanded or collapsed mode.
- Each navigation item displays its page emoji; in collapsed mode, the emoji is horizontally centered above the page abbreviation.
- The Products page displays all 10 products with their names, emoji, and unit prices.
- Selecting a product opens its details; the details page includes a way back to Products.
- A shopper can select a quantity, add a product, and see it in the cart.
- Cart quantity changes and removals update the displayed line totals and overall total.
- Cart contents remain after navigating between pages and refreshing the browser.
- Checkout shows the correct items, quantities, and total; **Process Order** shows a simulated confirmation without contacting a payment or backend service.
- The layout remains usable on desktop and phone screens, and the navigation abbreviates below 600 pixels.

## Wireframe diagrams

### VibeCodingWireframes.md

# Fruit Shop Prototype — Low-Fidelity Wireframes

These text-based wireframes translate the [PRD](./VibeCodingPRD.md) into a basic page structure. They describe layout and key controls, not final visual styling.

## Shared desktop layout

```text
+----------------------+-----------------------------------------------+
| FRUIT SHOP           |                                               |
|                      |  [Current page content]                      |
| > 🍎 Products        |                                               |
|   🔍 ProductDetails  |                                               |
|   🛒 ShoppingCart    |                                               |
|   ✅ Checkout        |                                               |
|                      |                                               |
+----------------------+-----------------------------------------------+
```

The left navigation is present on every page and stays anchored to the left edge while page content scrolls. The selected page is visibly active. The main content uses the remaining screen width.

## Navigation: expanded

```text
+----------------------+
| FRUIT SHOP           |
|                      |
| > 🍎 Products        |
|   🔍 ProductDetails  |
|   🛒 ShoppingCart    |
|   ✅ Checkout        |
+----------------------+
```

Use the full page names when the viewport is 600 pixels wide or wider.

## Navigation: collapsed below 600 pixels

```text
+------+
| FS   |
|      |
|  🍎  |
|   P  |
|  🔍  |
|  PD  |
|  🛒  |
|  SC  |
|  ✅  |
|   C  |
+------+
```

Abbreviations: **P** = Products, **PD** = ProductDetails, **SC** = ShoppingCart, **C** = Checkout. Each page's emoji appears beside its full label when expanded and above its abbreviation when collapsed. Keep each item as a usable navigation link and expose the full page name through an accessible name or tooltip. Main content can scroll vertically and should fit the narrow viewport without requiring horizontal scrolling where practical.

## Products

```text
+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Products                                      |
| > 🍎 Products        | Browse fruit                                  |
|   🔍 ProductDetails  |                                               |
|   🛒 ShoppingCart    | +-------------------------------------------+ |
|   ✅ Checkout        | | 🍎 Apples          $2.49 / lb             | |
|                      | | Crisp, sweet apples...                    | |
|                      | | Quantity [ 1.0 ]   [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍌 Bananas         $0.69 / lb             | |
|                      | | Ripe bananas...                            | |
|                      | | Quantity [ 1.0 ]   [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍊 Oranges         $1.99 / lb             | |
|                      | | ...                                       | |
|                      | | Quantity [ 1.0 ]   [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍓 Strawberries    $4.99 / container      | |
|                      | | ...                                       | |
|                      | | Quantity [ 1 ]     [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍇 Grapes          $3.49 / lb             | |
|                      | | 🍉 Watermelon      $0.79 / lb             | |
|                      | | 🍍 Pineapple       $3.99 / each           | |
|                      | | 🥭 Mangoes         $1.49 / each           | |
|                      | | 🍐 Pears           $2.29 / lb             | |
|                      | | 🍋 Lemons          $0.79 / each           | |
|                      | | Each row has quantity, Details, and Add.  | |
|                      | +-------------------------------------------+ |
|                      |                                               |
|                      | [Added to cart feedback appears here]         |
+----------------------+-----------------------------------------------+
```

Selecting a product name, emoji, or **Details** opens ProductDetails for that product. Each quantity control allows values greater than zero; fractional quantities are supported for products sold by weight.

## ProductDetails

```text
+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Product details                              |
|   🍎 Products        |                                               |
| > 🔍 ProductDetails  | [< Back to Products]                         |
|   🛒 ShoppingCart    |                                               |
|   ✅ Checkout        |                    🍎                         |
|                      |                  Apples                       |
|                      | Crisp, sweet apples for snacking or baking.  |
|                      |                                               |
|                      | Price: $2.49 / lb                            |
|                      | Quantity [ 1.0 ]          [Add to cart]      |
|                      | [Added to cart feedback appears here]        |
+----------------------+-----------------------------------------------+
```

### ProductDetails with no selected product

```text
+----------------------+-----------------------------------------------+
|                      | Product details                              |
|                      | No product selected.                         |
|                      | [Browse Products]                            |
+----------------------+-----------------------------------------------+
```

## ShoppingCart

```text
+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Shopping cart                               |
|   🍎 Products        |                                               |
|   🔍 ProductDetails  | Product          Quantity   Line total        |
| > 🛒 ShoppingCart    | ------------------------------------------- |
|   ✅ Checkout        | 🍎 Apples        [ 2.0 lb ]  $4.98 [Remove]   |
|                      | 🍌 Bananas       [ 1.0 lb ]  $0.69 [Remove]   |
|                      |                                               |
|                      | Cart total:                  $5.67            |
|                      | [Continue shopping]          [Go to checkout] |
+----------------------+-----------------------------------------------+
```

Line totals and cart total update when quantities change or items are removed.

### Empty cart

```text
+----------------------+-----------------------------------------------+
|                      | Shopping cart                               |
|                      | Your cart is empty.                         |
|                      | [Browse Products]                            |
+----------------------+-----------------------------------------------+
```

## Checkout

```text
+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Checkout                                    |
|   🍎 Products        |                                               |
|   🔍 ProductDetails  | Order summary                               |
|   🛒 ShoppingCart    | Product          Quantity   Price             |
| > ✅ Checkout        | ------------------------------------------- |
|                      | 🍎 Apples        2.0 lb      $4.98            |
|                      | 🍌 Bananas       1.0 lb      $0.69            |
|                      |                                               |
|                      | Total:                       $5.67            |
|                      |                                               |
|                      | [Process Order]                              |
|                      |                                               |
|                      | Simulated confirmation appears here after    |
|                      | processing; no payment is taken.             |
+----------------------+-----------------------------------------------+
```

The checkout summary uses each item's quantity and calculated line total. The **Process Order** action shows a confirmation and does not send an order to a service.

## Responsive behavior

- At 600 pixels and above, show the full navigation labels in the left-side menu.
- Below 600 pixels, show the one- or two-letter navigation abbreviations specified above.
- Let page content flow vertically on narrow screens. Product controls and cart rows may wrap or stack to remain usable.
- Keep all key actions available on narrow screens; avoid relying on hover-only interactions.

### Products.txt

```text
FRUIT SHOP - PRODUCTS PAGE
Low-fidelity desktop layout

+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Products                                      |
| > 🍎 Products        | Browse fruit                                  |
|   🔍 ProductDetails  |                                               |
|   🛒 ShoppingCart    | +-------------------------------------------+ |
|   ✅ Checkout        | | 🍎 Apples          $2.49 / lb             | |
|                      | | Quantity [ 1.0 ]   [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍌 Bananas         $0.69 / lb             | |
|                      | | Quantity [ 1.0 ]   [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍊 Oranges         $1.99 / lb             | |
|                      | | Quantity [ 1.0 ]   [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍓 Strawberries    $4.99 / container      | |
|                      | | Quantity [ 1 ]     [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍇 Grapes          $3.49 / lb             | |
|                      | | Quantity [ 1.0 ]   [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍉 Watermelon      $0.79 / lb             | |
|                      | | Quantity [ 1.0 ]   [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍍 Pineapple       $3.99 / each           | |
|                      | | Quantity [ 1 ]     [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🥭 Mangoes         $1.49 / each           | |
|                      | | Quantity [ 1 ]     [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍐 Pears           $2.29 / lb             | |
|                      | | Quantity [ 1.0 ]   [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | | 🍋 Lemons          $0.79 / each           | |
|                      | | Quantity [ 1 ]     [Details] [Add to cart]| |
|                      | +-------------------------------------------+ |
|                      | [Added to cart feedback appears here]         |
+----------------------+-----------------------------------------------+

Selecting a product or its Details control opens ProductDetails.
Quantities must be greater than zero. Fractional quantities are allowed
for products sold by weight. On narrow screens, product controls may wrap
or stack vertically.
```

### ProductDetails.txt

```text
FRUIT SHOP - PRODUCT DETAILS PAGE
Low-fidelity desktop layout

+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Product details                              |
|   🍎 Products        |                                               |
| > 🔍 ProductDetails  | [< Back to Products]                         |
|   🛒 ShoppingCart    |                                               |
|   ✅ Checkout        |                    🍎                         |
|                      |                  Apples                       |
|                      | Crisp, sweet apples for snacking or baking.  |
|                      |                                               |
|                      | Price: $2.49 / lb                            |
|                      | Quantity [ 1.0 ]          [Add to cart]      |
|                      | [Added to cart feedback appears here]        |
+----------------------+-----------------------------------------------+

The selected product supplies the name, description, unit price, and emoji.
The quantity control allows values greater than zero; fractional quantities
are supported for products sold by weight.

If no product is selected:

+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Product details                              |
|   🍎 Products        | No product selected.                         |
| > 🔍 ProductDetails  | [Browse Products]                            |
|   🛒 ShoppingCart    |                                               |
|   ✅ Checkout        |                                               |
+----------------------+-----------------------------------------------+
```

### ShoppingCart.txt

```text
FRUIT SHOP - SHOPPING CART PAGE
Low-fidelity desktop layout

+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Shopping cart                               |
|   🍎 Products        |                                               |
|   🔍 ProductDetails  | Product          Quantity   Line total        |
| > 🛒 ShoppingCart    | ------------------------------------------- |
|   ✅ Checkout        | 🍎 Apples        [ 2.0 lb ]  $4.98 [Remove]   |
|                      | 🍌 Bananas       [ 1.0 lb ]  $0.69 [Remove]   |
|                      |                                               |
|                      | Cart total:                  $5.67            |
|                      | [Continue shopping]          [Go to checkout] |
+----------------------+-----------------------------------------------+

The quantity controls update each line total and the cart total.
Remove deletes that product from the cart.

Empty cart state:

+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Shopping cart                               |
|   🍎 Products        | Your cart is empty.                         |
|   🔍 ProductDetails  | [Browse Products]                            |
| > 🛒 ShoppingCart    |                                               |
|   ✅ Checkout        |                                               |
+----------------------+-----------------------------------------------+

On narrow screens, cart rows and their controls may wrap or stack vertically.
```

### Checkout.txt

```text
FRUIT SHOP - CHECKOUT PAGE
Low-fidelity desktop layout

+----------------------+-----------------------------------------------+
| FRUIT SHOP           | Checkout                                    |
|   🍎 Products        |                                               |
|   🔍 ProductDetails  | Order summary                               |
|   🛒 ShoppingCart    | Product          Quantity   Price             |
| > ✅ Checkout        | ------------------------------------------- |
|                      | 🍎 Apples        2.0 lb      $4.98            |
|                      | 🍌 Bananas       1.0 lb      $0.69            |
|                      |                                               |
|                      | Total:                       $5.67            |
|                      |                                               |
|                      | [Process Order]                              |
|                      |                                               |
|                      | Simulated confirmation appears here after    |
|                      | processing; no payment is taken.             |
+----------------------+-----------------------------------------------+

Show each product, quantity, calculated line total, and the overall total.
Process Order displays a confirmation only. It does not collect payment or
send an order to a backend service.

On narrow screens, the summary can stack its product, quantity, and price
information vertically.
```

### Navigation.txt

```text
FRUIT SHOP - NAVIGATION WIREFRAMES
Navigation is shown on every page.
It stays anchored at the left edge while the page content scrolls, in expanded
or collapsed mode at every viewport size.

EXPANDED (viewport 600 pixels wide or wider)

+----------------------+
| FRUIT SHOP           |
|                      |
| > 🍎 Products        |
|   🔍 ProductDetails  |
|   🛒 ShoppingCart    |
|   ✅ Checkout        |
+----------------------+

COLLAPSED (viewport narrower than 600 pixels)

+------+
| FS   |
|      |
|  🍎  |
|   P  |
|  🔍  |
|  PD  |
|  🛒  |
|  SC  |
|  ✅  |
|   C  |
+------+

Abbreviations:
P  = Products
PD = ProductDetails
SC = ShoppingCart
C  = Checkout

The current page is marked as active with ">". Each item is a usable link.
Provide the full page name to assistive technology or as a tooltip when
only the abbreviation is visible.
Show the page emoji beside the full label when expanded; when collapsed,
center the emoji horizontally above its one- or two-letter abbreviation.
```
