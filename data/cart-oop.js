/*function Cart (){

  const cart = {
   cartItems: undefined,

  loadFromStorage: function(){
this.cartItems = 

JSON.parse(localStorage.getItem('cart-oop'));

if(!this.cartItems){
this .cartItems = [{
  productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
  quantity: 2,
  deliveryOptionId: '1'
  
},
{
  productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
  quantity: 1,
  deliveryOptionId: '2'
}];
}
},


 saveToStorage(){
  localStorage.setItem('cart-oop', JSON.stringify(this.cartItems));
},

 addToCart(productId){
    let marchingItem; 

    this.cartItems.forEach((cartItem)=>{
       if(productId === cartItem.productId){
         marchingItem = cartItem;  
       }
    });
    if(marchingItem){
      marchingItem.quantity +=1
    } else {
      
      this.cartItems.push({
      productId: productId,
      quantity: 1,
      deliveryOptionId: '1'
    });
    }

    this.saveToStorage();
  },

 removeFromCart(productId){
    const newCart = [];

    this.cart.forEach((cartItem)=>{
      if(cartItem.productId !== productId){
       newCart.push(cartItem);
      }
    })

    this.cart = newCart;

this.saveToStorage();
  },

  
 updateDeliveryOption(productId, deliveryOptionId){
    let marchingItem; 

    this.cart.forEach((cartItem)=>{
       if(productId === cartItem.productId){
         marchingItem = cartItem;  
       }
    });


    marchingItem.deliveryOptionId = deliveryOptionId;

    this.saveToStorage();
  }

};

return cart;
}

const cart = Cart();



cart.loadFromStorage();


cart.addToCart('83d4ca15-0f35-48f5-b7a3-1ea210004f2e')
console.log(cart)



  ;

  