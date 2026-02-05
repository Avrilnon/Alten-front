import { Injectable, inject, signal, computed } from "@angular/core";
import { Product } from "./product.model";
import { CartItem } from "./cart-item.model";

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_STORAGE_KEY = 'alten_cart_v1';

  private readonly _cart = signal<CartItem[]>(this.loadCart());

  public readonly cart = this._cart.asReadonly();
  public readonly cartCount = computed(() =>
    this._cart().reduce((sum, item) => sum + item.quantity, 0)
  );

  public readonly cartTotal = computed(() =>
    this._cart().reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  );

  private saveCart() {
    try {
      localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(this._cart()));
    } catch (e) {
      // ignore storage errors
    }
  }

  private loadCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.CART_STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as CartItem[];
    } catch (e) {
      return [];
    }
  }

  public getCart(): CartItem[] {
    return this._cart();
  }

  public addToCart(product: Product, quantity: number = 1) {
    if (!product) return;
    this._cart.update(items => {
      const idx = items.findIndex(i => i.productId === product.id);
      if (idx >= 0) {
        const updated = [...items];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      } else {
        return [...items, { productId: product.id, quantity, product }];
      }
    });
    this.saveCart();
  }

  public removeFromCart(productId: number) {
    this._cart.update(items => items.filter(i => i.productId !== productId));
    this.saveCart();
  }

  public updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    this._cart.update(items =>
      items.map(i => i.productId === productId ? { ...i, quantity } : i)
    );
    this.saveCart();
  }

  public clearCart() {
    this._cart.set([]);
    this.saveCart();
  }
}
