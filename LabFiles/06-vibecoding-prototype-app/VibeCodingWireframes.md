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
