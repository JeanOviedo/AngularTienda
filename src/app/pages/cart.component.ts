import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { CartItem } from '../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cartItems$: Observable<CartItem[]> = this.cartService.cartItems$;
  total$: Observable<number> = this.cartService.getTotalPrice();
  isCheckingOut = false;
  checkoutSuccess = false;

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
  }

  updateQuantity(productId: number, quantity: number) {
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  processOrder() {
    this.isCheckingOut = true;
    setTimeout(() => {
      this.isCheckingOut = false;
      this.checkoutSuccess = true;
      this.cartService.clearCart();
    }, 2000);
  }
}
