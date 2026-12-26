
/*import { cart } from "../../data/cart";
import { getProduct } from "../../data/products";


let productPriceCent = 0;

export function renderPaymentSummary (){
  createImageBitmap.foreach((cartItem)=>{
   getProduct(cartItem.productId);
   productPriceCent = products.priceCents * cartItem.quantity;
  })
}
console.log(productPriceCent);