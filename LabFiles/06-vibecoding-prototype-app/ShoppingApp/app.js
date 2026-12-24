"use strict";

const products = [
  {
    id: "apples",
    name: "Apples",
    description: "Crisp, sweet apples for snacking or baking.",
    priceCents: 249,
    unit: "lb",
    step: 0.1,
    emoji: "🍎",
  },
  {
    id: "bananas",
    name: "Bananas",
    description: "Ripe bananas, great for snacks and smoothies.",
    priceCents: 69,
    unit: "lb",
    step: 0.1,
    emoji: "🍌",
  },
  {
    id: "oranges",
    name: "Oranges",
    description: "Juicy oranges with a bright citrus flavor.",
    priceCents: 199,
    unit: "lb",
    step: 0.1,
    emoji: "🍊",
  },
  {
    id: "strawberries",
    name: "Strawberries",
    description: "Sweet strawberries sold in a one-pound container.",
    priceCents: 499,
    unit: "container",
    step: 1,
    emoji: "🍓",
  },
  {
    id: "grapes",
    name: "Grapes",
    description: "Seedless grapes, sold by the pound.",
    priceCents: 349,
    unit: "lb",
    step: 0.1,
    emoji: "🍇",
  },
  {
    id: "watermelon",
    name: "Watermelon",
    description: "Refreshing watermelon sold by the pound.",
    priceCents: 79,
    unit: "lb",
    step: 0.1,
    emoji: "🍉",
  },
  {
    id: "pineapple",
    name: "Pineapple",
    description: "A whole tropical pineapple.",
    priceCents: 399,
    unit: "each",
    step: 1,
    emoji: "🍍",
  },
  {
    id: "mangoes",
    name: "Mangoes",
    description: "Sweet, ripe mangoes sold individually.",
    priceCents: 149,
    unit: "each",
    step: 1,
    emoji: "🥭",
  },
  {
    id: "pears",
    name: "Pears",
    description: "Juicy pears with a mellow sweetness.",
    priceCents: 229,
    unit: "lb",
    step: 0.1,
    emoji: "🍐",
  },
  {
    id: "lemons",
    name: "Lemons",
    description: "Tart lemons for cooking and drinks.",
    priceCents: 79,
    unit: "each",
    step: 1,
    emoji: "🍋",
  },
];

const CART_STORAGE_KEY = "fruit-shop-cart";
const page = document.body.dataset.page;
const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const cartCountFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
});
let storageWarning = "";
let feedbackTimer;

function getProduct(productId) {
  return products.find((product) => product.id === productId);
}

function formatMoney(cents) {
  return currencyFormatter.format(cents / 100);
}

function formatQuantity(quantity, product) {
  const amount = product.step < 1 ? quantity.toFixed(1) : String(quantity);
  return `${amount} ${product.unit}`;
}

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function loadCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
      return {};
    }

    const parsedCart = JSON.parse(savedCart);
    if (!parsedCart || typeof parsedCart !== "object" || Array.isArray(parsedCart)) {
      throw new TypeError("Saved cart data has an invalid format.");
    }

    return Object.fromEntries(
      Object.entries(parsedCart).filter(([productId, quantity]) => {
        return getProduct(productId) && Number.isFinite(quantity) && quantity > 0;
      }),
    );
  } catch (error) {
    console.error("Could not load the saved shopping cart.", error);
    storageWarning = "The saved cart could not be read. You can continue with a new cart.";
    return {};
  }
}

const cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    storageWarning = "";
    updateStorageWarning();
    updateCartBadge();
    return true;
  } catch (error) {
    console.error("Could not save the shopping cart.", error);
    storageWarning = "Cart changes cannot be saved in this browser session.";
    updateStorageWarning();
    updateCartBadge();
    return false;
  }
}

function clearCart() {
  Object.keys(cart).forEach((productId) => {
    delete cart[productId];
  });
  return saveCart();
}

function updateStorageWarning() {
  const warning = document.querySelector("[data-storage-warning]");
  if (!warning) {
    return;
  }

  warning.textContent = storageWarning;
  warning.hidden = !storageWarning;
}

function showNotification(message, tone = "success") {
  const notification = document.querySelector("[data-feedback]");
  if (!notification) {
    return;
  }

  window.clearTimeout(feedbackTimer);
  notification.textContent = message;
  notification.dataset.tone = tone;
  notification.hidden = false;
  feedbackTimer = window.setTimeout(() => {
    notification.hidden = true;
    notification.textContent = "";
  }, 4500);
}

function updateCartBadge() {
  const badge = document.querySelector("[data-cart-count]");
  const cartLink = badge?.closest("a");
  if (!badge || !cartLink) {
    return;
  }

  const count = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const formattedCount = cartCountFormatter.format(count);
  badge.textContent = count > 99 ? "99+" : formattedCount;
  badge.hidden = count === 0;
  cartLink.setAttribute(
    "aria-label",
    `Shopping cart, ${formattedCount} ${count === 1 ? "item" : "items"}`,
  );
}

function setActiveNavigation() {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === page) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function getCartEntries() {
  return Object.entries(cart)
    .map(([productId, quantity]) => ({
      product: getProduct(productId),
      quantity,
    }))
    .filter((entry) => entry.product);
}

function getCartTotalCents() {
  return getCartEntries().reduce((total, entry) => {
    return total + Math.round(entry.product.priceCents * entry.quantity);
  }, 0);
}

function getQuantityInputValue(input, product) {
  const quantity = Number(input.value);
  if (
    !Number.isFinite(quantity)
    || quantity <= 0
    || (product.step === 1 && !Number.isInteger(quantity))
  ) {
    input.setAttribute("aria-invalid", "true");
    showNotification("Enter a valid quantity greater than zero.", "error");
    return null;
  }

  input.removeAttribute("aria-invalid");
  return quantity;
}

function addToCart(product, quantity) {
  cart[product.id] = (cart[product.id] || 0) + quantity;
  const saved = saveCart();
  showNotification(
    saved
      ? `${formatQuantity(quantity, product)} of ${product.name} added to your cart.`
      : `${formatQuantity(quantity, product)} of ${product.name} added for this session, but could not be saved.`,
    saved ? "success" : "warning",
  );
}

function makeQuantityInput(product, id) {
  const label = createElement("label", "quantity-label");
  label.htmlFor = id;
  label.append(createElement("span", "", "Quantity"));

  const input = createElement("input", "quantity-input");
  input.id = id;
  input.type = "number";
  input.min = String(product.step);
  input.step = String(product.step);
  input.value = product.step < 1 ? "1.0" : "1";
  input.inputMode = product.step < 1 ? "decimal" : "numeric";
  label.append(input);
  return { label, input };
}

function renderProducts() {
  const productList = document.querySelector("#product-list");
  if (!productList) {
    return;
  }

  products.forEach((product) => {
    const card = createElement("article", "product-card");
    const top = createElement("div", "product-card-top");
    const emoji = createElement("span", "product-emoji", product.emoji);
    emoji.setAttribute("role", "img");
    emoji.setAttribute("aria-label", product.name);

    const price = createElement(
      "p",
      "product-price",
      `${formatMoney(product.priceCents)} / ${product.unit}`,
    );
    top.append(emoji, price);

    const name = createElement("h2", "", product.name);
    const description = createElement("p", "product-description", product.description);
    const controls = createElement("div", "product-controls");
    const quantityControl = makeQuantityInput(product, `product-quantity-${product.id}`);
    const detailsLink = createElement("a", "button-secondary", "Details");
    detailsLink.href = `ProductDetails.html?id=${encodeURIComponent(product.id)}`;

    const addButton = createElement("button", "button", "Add to cart");
    addButton.type = "button";
    addButton.addEventListener("click", () => {
      const quantity = getQuantityInputValue(quantityControl.input, product);
      if (quantity !== null) {
        addToCart(product, quantity);
      }
    });

    controls.append(quantityControl.label, detailsLink, addButton);
    card.append(top, name, description, controls);
    productList.append(card);
  });
}

function renderProductDetails() {
  const container = document.querySelector("#product-detail");
  if (!container) {
    return;
  }

  const product = getProduct(new URLSearchParams(window.location.search).get("id"));
  const backLink = createElement("a", "detail-back", "← Back to Products");
  backLink.href = "Products.html";
  container.append(backLink);

  if (!product) {
    const emptyState = createElement("section", "empty-state");
    emptyState.append(
      createElement("div", "empty-icon", "🍎"),
      createElement("h1", "", "No product selected"),
      createElement("p", "", "Choose a fruit from the products page to see its details."),
    );
    const browseLink = createElement("a", "button", "Browse products");
    browseLink.href = "Products.html";
    emptyState.append(browseLink);
    container.append(emptyState);
    return;
  }

  document.title = `${product.name} | Fruit Shop`;
  const card = createElement("article", "detail-card");
  const emoji = createElement("div", "detail-emoji", product.emoji);
  emoji.setAttribute("role", "img");
  emoji.setAttribute("aria-label", product.name);

  const copy = createElement("div", "detail-copy");
  copy.append(
    createElement("p", "eyebrow", "Fresh from the fruit stand"),
    createElement("h1", "", product.name),
    createElement("p", "detail-description", product.description),
    createElement("p", "detail-price", `${formatMoney(product.priceCents)} / ${product.unit}`),
  );

  const controls = createElement("div", "detail-controls");
  const quantityControl = makeQuantityInput(product, "detail-quantity");
  const addButton = createElement("button", "button", "Add to cart");
  addButton.type = "button";
  addButton.addEventListener("click", () => {
    const quantity = getQuantityInputValue(quantityControl.input, product);
    if (quantity !== null) {
      addToCart(product, quantity);
    }
  });
  controls.append(quantityControl.label, addButton);
  copy.append(controls);
  card.append(emoji, copy);
  container.append(card);
}

function createEmptyState(title, message, linkText, linkHref) {
  const state = createElement("div", "empty-state");
  state.append(
    createElement("div", "empty-icon", "🧺"),
    createElement("h2", "", title),
    createElement("p", "", message),
  );
  const link = createElement("a", "button", linkText);
  link.href = linkHref;
  state.append(link);
  return state;
}

function createCartRow(entry, { editable }) {
  const { product, quantity } = entry;
  const row = createElement("div", "cart-row");
  const productInfo = createElement("div", "cart-product");
  productInfo.append(
    createElement("span", "cart-product-emoji", product.emoji),
    createElement("span", "cart-product-name", product.name),
  );

  const quantityCell = createElement("div", "cart-quantity-cell");
  if (editable) {
    const input = createElement("input", "quantity-input cart-quantity");
    input.type = "number";
    input.min = String(product.step);
    input.step = String(product.step);
    input.value = product.step < 1 ? quantity.toFixed(1) : String(quantity);
    input.setAttribute("aria-label", `Quantity of ${product.name}`);
    input.addEventListener("change", () => {
      const nextQuantity = getQuantityInputValue(input, product);
      if (nextQuantity === null) {
        input.value = product.step < 1 ? quantity.toFixed(1) : String(quantity);
        return;
      }
      cart[product.id] = nextQuantity;
      const saved = saveCart();
      renderCart();
      showNotification(
        saved
          ? `${product.name} quantity updated.`
          : `${product.name} quantity updated for this session, but could not be saved.`,
        saved ? "success" : "warning",
      );
    });
    quantityCell.append(input);
  } else {
    quantityCell.textContent = formatQuantity(quantity, product);
  }

  const lineTotal = createElement(
    "span",
    "line-total",
    formatMoney(Math.round(product.priceCents * quantity)),
  );
  row.append(productInfo, quantityCell, lineTotal);

  if (editable) {
    const removeButton = createElement("button", "remove-button", "Remove");
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Remove ${product.name} from cart`);
    removeButton.addEventListener("click", () => {
      delete cart[product.id];
      const saved = saveCart();
      renderCart();
      showNotification(
        saved
          ? `${product.name} removed from your cart.`
          : `${product.name} removed for this session, but the change could not be saved.`,
        saved ? "success" : "warning",
      );
    });
    row.append(removeButton);
  }

  return row;
}

function renderCart() {
  const container = document.querySelector("#cart-content");
  if (!container) {
    return;
  }

  container.replaceChildren();
  const entries = getCartEntries();
  if (entries.length === 0) {
    container.append(
      createEmptyState(
        "Your cart is empty",
        "Browse the fruit selection and add something tasty.",
        "Browse products",
        "Products.html",
      ),
    );
    return;
  }

  const panel = createElement("section", "cart-panel");
  panel.setAttribute("aria-label", "Shopping cart items");
  const heading = createElement("div", "cart-heading");
  heading.append(
    createElement("span", "", "Product"),
    createElement("span", "", "Quantity"),
    createElement("span", "", "Line total"),
    createElement("span", "", "Actions"),
  );
  panel.append(heading);
  entries.forEach((entry) => panel.append(createCartRow(entry, { editable: true })));

  const footer = createElement("div", "cart-footer");
  footer.append(createElement("p", "cart-total", `Cart total: ${formatMoney(getCartTotalCents())}`));
  const actions = createElement("div", "cart-actions");
  const continueLink = createElement("a", "button-secondary", "Continue shopping");
  continueLink.href = "Products.html";
  const checkoutLink = createElement("a", "button", "Go to checkout");
  checkoutLink.href = "Checkout.html";
  const cancelButton = createElement("button", "button-secondary", "Cancel cart");
  cancelButton.type = "button";
  cancelButton.addEventListener("click", () => {
    const saved = clearCart();
    renderCart();
    showNotification(
      saved
        ? "Cart cancelled. Your basket is empty."
        : "Cart cleared for this session, but the change could not be saved.",
      saved ? "success" : "warning",
    );
  });
  actions.append(continueLink, cancelButton, checkoutLink);
  footer.append(actions);
  panel.append(footer);
  container.append(panel);
}

function renderCheckout() {
  const container = document.querySelector("#checkout-content");
  if (!container) {
    return;
  }

  container.replaceChildren();
  const entries = getCartEntries();
  if (entries.length === 0) {
    container.append(
      createEmptyState(
        "Your cart is empty",
        "Add fruit to your cart before checking out.",
        "Browse products",
        "Products.html",
      ),
    );
    return;
  }

  const panel = createElement("section", "summary-panel");
  const orderSummary = createElement("div", "checkout-order-summary");
  orderSummary.append(createElement("h2", "", "Order summary"));
  entries.forEach(({ product, quantity }) => {
    const row = createElement("div", "summary-row");
    const name = createElement("span", "summary-product");
    name.append(
      createElement("span", "cart-product-emoji", product.emoji),
      createElement("span", "cart-product-name", product.name),
    );
    row.append(
      name,
      createElement("span", "summary-quantity", formatQuantity(quantity, product)),
      createElement("span", "line-total", formatMoney(Math.round(product.priceCents * quantity))),
    );
    orderSummary.append(row);
  });

  const total = createElement("p", "summary-total");
  total.append(
    createElement("span", "", "Total"),
    createElement("span", "", formatMoney(getCartTotalCents())),
  );
  orderSummary.append(total);

  const confirmation = createElement("div", "notice-banner");
  confirmation.hidden = true;
  confirmation.setAttribute("role", "status");
  confirmation.append(
    createElement("span", "", "✓"),
    createElement("span", "", "Thank you! Your demo order has been processed. No payment was taken."),
  );

  const actions = createElement("div", "checkout-actions");
  const processButton = createElement("button", "button", "Process Order");
  processButton.type = "button";
  processButton.addEventListener("click", () => {
    const saved = clearCart();
    processButton.disabled = true;
    orderSummary.replaceChildren();
    orderSummary.hidden = true;
    actions.hidden = true;
    confirmation.hidden = false;
    const backToCartLink = document.querySelector("[data-back-to-cart]");
    const startNewOrderLink = document.querySelector("[data-start-new-order]");
    if (backToCartLink) {
      backToCartLink.hidden = true;
    }
    if (startNewOrderLink) {
      startNewOrderLink.hidden = false;
    }
    showNotification(
      saved
        ? "Thank you! Your demo order is complete. Your basket is now empty; no payment was taken."
        : "Thank you! Your demo order is complete, but the cleared basket could not be saved. No payment was taken.",
      saved ? "success" : "warning",
    );
  });

  const cancelButton = createElement("button", "button-secondary", "Cancel cart");
  cancelButton.type = "button";
  cancelButton.addEventListener("click", () => {
    const saved = clearCart();
    renderCheckout();
    showNotification(
      saved
        ? "Cart cancelled. Your basket is empty."
        : "Cart cleared for this session, but the change could not be saved.",
      saved ? "success" : "warning",
    );
  });
  actions.append(processButton, cancelButton);
  panel.append(orderSummary, actions, confirmation);
  panel.append(
    createElement(
      "p",
      "checkout-note",
      "Prototype only: this action does not collect payment or send an order.",
    ),
  );
  container.append(panel);
}

setActiveNavigation();
updateStorageWarning();
updateCartBadge();

if (page === "Products") {
  renderProducts();
} else if (page === "ProductDetails") {
  renderProductDetails();
} else if (page === "ShoppingCart") {
  renderCart();
} else if (page === "Checkout") {
  renderCheckout();
}
