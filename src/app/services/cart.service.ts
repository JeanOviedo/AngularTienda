import { Injectable } from '@angular/core';
import { BehaviorSubject, map, take } from 'rxjs';
import { CartItem, Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems = new BehaviorSubject<CartItem[]>([]);
    cartItems$ = this.cartItems.asObservable();

    constructor() {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.cartItems.next(JSON.parse(savedCart));
        }
    }

    private saveCart(items: CartItem[]) {
        localStorage.setItem('cart', JSON.stringify(items));
        this.cartItems.next(items);
    }

    addToCart(product: Product) {
        this.cartItems$.pipe(take(1)).subscribe(items => {
            const existingItem = items.find(item => item.product.id === product.id);
            if (existingItem) {
                existingItem.quantity += 1;
                this.saveCart([...items]);
            } else {
                this.saveCart([...items, { product, quantity: 1 }]);
            }
        });
    }

    removeFromCart(productId: number) {
        this.cartItems$.pipe(take(1)).subscribe(items => {
            this.saveCart(items.filter(item => item.product.id !== productId));
        });
    }

    updateQuantity(productId: number, quantity: number) {
        if (quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }
        this.cartItems$.pipe(take(1)).subscribe(items => {
            const existingItem = items.find(item => item.product.id === productId);
            if (existingItem) {
                existingItem.quantity = quantity;
                this.saveCart([...items]);
            }
        });
    }

    clearCart() {
        this.saveCart([]);
    }

    getTotalItems() {
        return this.cartItems$.pipe(
            map(items => items.reduce((acc, item) => acc + item.quantity, 0))
        );
    }

    getTotalPrice() {
        return this.cartItems$.pipe(
            map(items => items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0))
        );
    }
}
