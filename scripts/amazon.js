
import { cart } from '../data/cart-class.js';
import { products } from '../data/products.js';

// Generate the HTML for all products.
let productsHTML = '';

products.forEach((product) => {
  productsHTML += `
    <div class="product-container">
      <div class="product-image-container">
        <img
          class="product-image"
          src="${product.image}"
        />
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>

      <div class="product-rating-container">
        <img
          class="product-rating-stars"
          src="${product.getStarsUrl()}"
        />
        <div class="product-rating-count">
          ${product.rating.count}
        </div>
      </div>

      <div class="product-price">
        ${product.getPrice()}
      </div>

      <div class="product-quantity-container">
        <select class="js-quantity-selector">
          <option selected value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div class="product-spacer"></div>

      ${product.extraInfoHTML()}

      <div class="added-to-cart js-added-to-cart">
        <img src="images/icons/checkmark.png" />
        Added
      </div>

      <button
        class="add-to-cart-button button-primary js-add-to-cart"
        data-product-id="${product.id}"
      >
        Add to Cart
      </button>
    </div>
  `;
});

// Display the products on the page.
document.querySelector('.js-product-grid').innerHTML = productsHTML;


// Display the current cart quantity.
function updateCartQuantity() {
  const cartQuantity = cart.calculateCartQuantity();

  document.querySelector('.js-cart-quantity').innerHTML =
    cartQuantity;
}

updateCartQuantity();


// Add products to the cart when a button is clicked.
document.querySelectorAll('.js-add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    const productId = button.dataset.productId;

    // Find the product card containing this button.
    const productContainer = button.closest('.product-container');

    // Get the quantity selected for this product.
    const quantitySelector = productContainer.querySelector(
      '.js-quantity-selector'
    );

    const quantity = Number(quantitySelector.value);

    // Add the selected quantity to the cart.
    cart.addToCart(productId, quantity);

    // Update the cart quantity displayed in the header.
    updateCartQuantity();

    // Show the Added message.
    const addedMessage = productContainer.querySelector(
      '.js-added-to-cart'
    );

    addedMessage.classList.add('added-to-cart-visible');

    // Hide the Added message after 2 seconds.
    setTimeout(() => {
      addedMessage.classList.remove('added-to-cart-visible');
    }, 2000);
  });
});
