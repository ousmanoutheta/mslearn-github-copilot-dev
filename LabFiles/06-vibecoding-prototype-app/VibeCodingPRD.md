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
