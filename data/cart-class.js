
class Cart {
  cartItems = undefined;

  #localStorageKey;

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.loadFromStorage();
  }

  // Load cart items from localStorage.
  loadFromStorage() {
    this.cartItems = JSON.parse(
      localStorage.getItem(this.#localStorageKey)
    );

    if (!this.cartItems) {
      this.cartItems = [
        {
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionId: '1'
        },
        {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionId: '2'
        }
      ];

      this.saveToStorage();
    }
  }

  // Save cart items to localStorage.
  saveToStorage() {
    localStorage.setItem(
      this.#localStorageKey,
      JSON.stringify(this.cartItems)
    );
  }

  // Add a product to the cart.
  addToCart(productId, quantity = 1) {
    let matchingItem;

    this.cartItems.forEach((cartItem) => {
      if (cartItem.productId === productId) {
        matchingItem = cartItem;
      }
    });

    if (matchingItem) {
      matchingItem.quantity += quantity;
    } else {
      this.cartItems.push({
        productId: productId,
        quantity: quantity,
        deliveryOptionId: '1'
      });
    }

    this.saveToStorage();
  }

  // Remove a product from the cart.
  removeFromCart(productId) {
    this.cartItems = this.cartItems.filter((cartItem) => {
      return cartItem.productId !== productId;
    });

    this.saveToStorage();
  }

  // Update the delivery option.
  updateDeliveryOption(productId, deliveryOptionId) {
    const matchingItem = this.cartItems.find((cartItem) => {
      return cartItem.productId === productId;
    });

    if (!matchingItem) {
      return;
    }

    matchingItem.deliveryOptionId = deliveryOptionId;

    this.saveToStorage();
  }

  // Update product quantity.
  updateQuantity(productId, quantity) {
    const matchingItem = this.cartItems.find((cartItem) => {
      return cartItem.productId === productId;
    });

    if (!matchingItem) {
      return;
    }

    matchingItem.quantity = quantity;

    this.saveToStorage();
  }

  // Calculate the total number of products in the cart.
  calculateCartQuantity() {
    let cartQuantity = 0;

    this.cartItems.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });

    return cartQuantity;
  }
}

// Create one shared cart instance.
export const cart = new Cart('cart-oop');
