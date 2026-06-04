import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartServiceService {

  totalPrice = new BehaviorSubject(0);

  constructor() { }

  getTotalPrice(): number {
    return this.totalPrice.getValue();
  }

  setTotalPrice(price: number): void {
    this.totalPrice.next(price);
  }

  addItemPrice(itemPrice: number): void {
    const currentTotal = this.getTotalPrice();
    this.setTotalPrice(currentTotal + itemPrice);
  }
  incrementTotalPrice(incrementAmount: number): void {
    const currentTotal = this.getTotalPrice();
    this.setTotalPrice(currentTotal + incrementAmount);
  }

  decrementTotalPrice(decrementAmount: number): void {
    const currentTotal = this.getTotalPrice();
    const newTotal = Math.max(0, currentTotal - decrementAmount);
    this.setTotalPrice(newTotal);
  }
}
