
import { cart } from '../data/cart-class.js';
import { products, getProduct } from '../data/products.js';
import { deliveryOptions } from '../data/delivery-options.js';
import { formatCurrency } from './utils/money.js';

// Render the cart products.
function renderCheckout() {
  let cartHTML = '';

  cart.cartItems.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);

    // Skip cart items whose product no longer exists.
    if (!product) {
      return;
    }

    const deliveryOption = deliveryOptions.find((option) => {
      return option.id === cartItem.deliveryOptionId;
    }) || deliveryOptions[0];

    const today = new Date();
    const deliveryDate = new Date(today);

    deliveryDate.setDate(
      today.getDate() + deliveryOption.deliveryDays
    );

    const formattedDate = deliveryDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });

    let deliveryOptionsHTML = '';

    deliveryOptions.forEach((option) => {
      const optionDate = new Date();
      optionDate.setDate(optionDate.getDate() + option.deliveryDays);

      const optionFormattedDate = optionDate.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
      });

      const price = option.priceCents === 0
        ? 'FREE'
        : `$${formatCurrency(option.priceCents)}`;

      const checked = option.id === cartItem.deliveryOptionId
        ? 'checked'
        : '';

      deliveryOptionsHTML += `
        <div class="delivery-option">
          <input
            type="radio"
            class="delivery-option-input js-delivery-option"
            name="delivery-option-${product.id}"
            data-product-id="${product.id}"
            data-delivery-option-id="${option.id}"
            ${checked}
          >

          <div>
            <div class="delivery-option-date">
              ${optionFormattedDate}
            </div>

            <div class="delivery-option-price">
              ${price} - Shipping
            </div>
          </div>
        </div>
      `;
    });

    cartHTML += `
      <div class="cart-item-container">
        <div class="delivery-date">
          Delivery date: ${formattedDate}
        </div>

        <div class="cart-item-details-grid">
          <img
            class="product-image"
            src="${product.image}"
          >

          <div class="cart-item-details">
            <div class="product-name">
              ${product.name}
            </div>

            <div class="product-price">
              $${formatCurrency(product.priceCents)}
            </div>

            <div class="product-quantity">
              <span>
                Quantity: <span class="quantity-label">${cartItem.quantity}</span>
              </span>

              <span
                class="update-quantity-link link-primary js-update-quantity"
                data-product-id="${product.id}"
              >
                Update
              </span>

              <span
                class="delete-quantity-link link-primary js-delete-item"
                data-product-id="${product.id}"
              >
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>

            ${deliveryOptionsHTML}
          </div>
        </div>
      </div>
    `;
  });

  document.querySelector('.js-order-summary').innerHTML =
    cartHTML || '<p>Your cart is empty.</p>';

  renderPaymentSummary();
  addCheckoutEventListeners();
}


// Calculate and display the payment summary.
function renderPaymentSummary() {
  let totalProductPriceCents = 0;
  let totalShippingCents = 0;

  cart.cartItems.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);

    if (!product) {
      return;
    }

    const deliveryOption = deliveryOptions.find((option) => {
      return option.id === cartItem.deliveryOptionId;
    }) || deliveryOptions[0];

    totalProductPriceCents +=
      product.priceCents * cartItem.quantity;

    totalShippingCents += deliveryOption.priceCents;
  });

  const totalBeforeTaxCents =
    totalProductPriceCents + totalShippingCents;

  const taxCents = Math.round(totalBeforeTaxCents * 0.1);

  const totalCents = totalBeforeTaxCents + taxCents;

  document.querySelector('.js-payment-summary').innerHTML = `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (${cart.calculateCartQuantity()}):</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalProductPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping & handling:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalShippingCents)}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalBeforeTaxCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">
        $${formatCurrency(taxCents)}
      </div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalCents)}
      </div>
    </div>

    <button class="place-order-button button-primary">
      Place your order
    </button>
  `;
}


// Add click events for Delete, Update and delivery options.
function addCheckoutEventListeners() {
  document.querySelectorAll('.js-delete-item').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;

      cart.removeFromCart(productId);

      renderCheckout();
    });
  });

  document.querySelectorAll('.js-update-quantity').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;

      const newQuantity = prompt('Enter the new quantity:');

      if (newQuantity === null) {
        return;
      }

      const quantity = Number(newQuantity);

      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        alert('Please enter a quantity between 1 and 10.');
        return;
      }

      cart.updateQuantity(productId, quantity);

      renderCheckout();
    });
  });

  document.querySelectorAll('.js-delivery-option').forEach((radio) => {
    radio.addEventListener('change', () => {
      const productId = radio.dataset.productId;
      const deliveryOptionId = radio.dataset.deliveryOptionId;

      cart.updateDeliveryOption(productId, deliveryOptionId);

      renderCheckout();
    });
  });
}


// Start the checkout page.
renderCheckout();
