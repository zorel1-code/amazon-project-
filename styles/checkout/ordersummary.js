
/*import {
  cart,
  removeFromCart,
  updateDeliveryOption
} from '../data/cart.js';

import { products } from '../data/products.js';
import { formatCurrency } from './utils/money.js';

import {
  hello
} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';

import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

import { deliveryOption } from '../data/deliveryoption.js';


hello();

let cartSummaryHTML = '';

cart.forEach((cartItem) => {

  const productId = cartItem.productId;

  let marchingProduct;

  products.forEach((product) => {
    if (productId === product.id) {
      marchingProduct = product;
    }
  });


  // Find the selected delivery option for this product.
  const deliveryOptionId = cartItem.deliveryOptionId;

  let matchingDeliveryOption;

  deliveryOption.forEach((option) => {
    if (option.id === deliveryOptionId) {
      matchingDeliveryOption = option;
    }
  });


  // Calculate the delivery date using the selected option.
  const today = dayjs();

  const deliveryDate = today.add(
    matchingDeliveryOption.deliveryDays,
    'days'
  );

  const datestring = deliveryDate.format(
    'dddd, MMMM D'
  );


  cartSummaryHTML += `
    <div class="cart-item-container
      js-cart-item-container-${marchingProduct.id}">

      <div class="delivery-date">
        Delivery date: ${datestring}
      </div>

      <div class="cart-item-details-grid">

        <img
          class="product-image"
          src="${marchingProduct.image}"
        />

        <div class="cart-item-details">

          <div class="product-name">
            ${marchingProduct.name}
          </div>

          <div class="product-price">
            $${formatCurrency(marchingProduct.priceCents)}
          </div>

          <div class="product-quantity">

            <span>
              Quantity:
              <span class="quantity-label">
                ${cartItem.quantity}
              </span>
            </span>

            <span class="update-quantity-link link-primary">
              Update
            </span>

            <span
              class="delete-quantity-link link-primary js-delete-link"
              data-product-id="${marchingProduct.id}">
              Delete
            </span>

          </div>
        </div>

        <div class="delivery-options">

          <div class="delivery-options-title">
            Choose a delivery option:
          </div>

          ${deliveryOptionsHTML(marchingProduct, cartItem)}

        </div>

      </div>
    </div>
  `;
});


function deliveryOptionsHTML(marchingProduct, cartItem) {

  let html = '';

  deliveryOption.forEach((deliveryoption) => {

    const today = dayjs();

    const deliveryDate = today.add(
      deliveryoption.deliveryDays,
      'days'
    );

    const datestring = deliveryDate.format(
      'dddd, MMMM D'
    );

    const priceString = deliveryoption.priceCents === 0
      ? 'FREE Shipping'
      : `$${formatCurrency(deliveryoption.priceCents)} - Shipping`;

    const isChecked =
      deliveryoption.id === cartItem.deliveryOptionId;


    html += `
      <div
        class="delivery-option js-delivery-option"
        data-product-id="${marchingProduct.id}"
        data-delivery-option-id="${deliveryoption.id}">

        <input
          type="radio"
          ${isChecked ? 'checked' : ''}
          class="delivery-option-input"
          name="delivery-option-${marchingProduct.id}"
        />

        <div>
          <div class="delivery-option-date">
            ${datestring}
          </div>

          <div class="delivery-option-price">
            ${priceString}
          </div>
        </div>

      </div>
    `;

  });

  return html;
}


// Display the cart summary.
document.querySelector('.js-order-summary').innerHTML =
  cartSummaryHTML;


// Delete product from cart.
document.querySelectorAll('.js-delete-link')
  .forEach((link) => {

    link.addEventListener('click', () => {

      const productId = link.dataset.productId;

      removeFromCart(productId);

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );

      container.remove();

    });

  });


// Update delivery option.
document.querySelectorAll('.js-delivery-option')
  .forEach((element) => {

    element.addEventListener('click', () => {

      const {
        productId,
        deliveryOptionId
      } = element.dataset;

      updateDeliveryOption(productId, deliveryOptionId);

      // Reload to display the newly selected delivery option.
      window.location.reload();

    });

  });
