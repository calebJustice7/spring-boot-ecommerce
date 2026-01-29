import { Injectable } from '@angular/core';
import { CartItem } from '../common/cart-item';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  
  cartItems: CartItem[] = [];
  totalPrice: Subject<number> = new BehaviorSubject<number>(0);
  totalQuantity: Subject<number> = new BehaviorSubject<number>(0);

  constructor() {}

  addToCart(item: CartItem) {
    let alreadyExistsInCart = false;
    let existingCartItem: CartItem | undefined = undefined;
  
    if (this.cartItems.length > 0) {

      existingCartItem = this.cartItems.find((tempCartItem) => tempCartItem.id === item.id);

      alreadyExistsInCart = (existingCartItem != undefined);
    }

    if (alreadyExistsInCart && existingCartItem) {
      existingCartItem.quantity++;
    } else {
      this.cartItems.push(item);
    }

    this.computeCartTotals();
  }

  computeCartTotals() {
    let totalPriceValue = 0;
    let totalQuantityValue = 0;

    for (let currentCartItem of this.cartItems) {
      totalPriceValue += currentCartItem.quantity * currentCartItem.unitPrice;
      totalQuantityValue += currentCartItem.quantity;
    }

    // publishes event to subscribers
    this.totalPrice.next(totalPriceValue);
    this.totalQuantity.next(totalQuantityValue);
  }

  decrementQuantity(item: CartItem) {
    item.quantity--;

    if (item.quantity == 0) {
      this.remove(item);
    } else {
      this.computeCartTotals();
    }
  }

  remove(item: CartItem) {
    const index = this.cartItems.findIndex((tmp) => tmp.id === item.id);

    if (index > -1) {
      this.cartItems.splice(index, 1);

      this.computeCartTotals();
    } 
  }
}
