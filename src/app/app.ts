import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {RouterOutlet, RouterLink, RouterLinkActive} from '@angular/router';
import {CommonModule} from '@angular/common';
import {CartService, CartItem} from './services/cart.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Inject Cart Service
  readonly cartService = inject(CartService);

  // Cart Drawer open/close state
  isCartOpen = signal<boolean>(false);

  toggleCart() {
    this.isCartOpen.update(v => !v);
  }

  closeCart() {
    this.isCartOpen.set(false);
  }

  openCart() {
    this.isCartOpen.set(true);
  }

  // Cart modifications
  incrementItem(item: CartItem) {
    this.cartService.updateQuantity(item.product.id, item.quantity + 1, item.color);
  }

  decrementItem(item: CartItem) {
    this.cartService.updateQuantity(item.product.id, item.quantity - 1, item.color);
  }

  removeItem(item: CartItem) {
    this.cartService.removeFromCart(item.product.id, item.color);
  }

  // Clear cart
  clearAll() {
    this.cartService.clearCart();
  }

  // Check if any item in cart doesn't meet MOQ
  hasMoqIssues(): boolean {
    return this.cartService.moqWarnings().length > 0;
  }
}
