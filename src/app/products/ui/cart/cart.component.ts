import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputNumberModule } from 'primeng/inputnumber';
import { CartService } from "../../data-access/cart.service";

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, InputNumberModule],
  template: `
    <div class="p-4">
      <h1 class="text-2xl font-bold mb-4">Panier</h1>
      @if (cartItems().length === 0) {
        <p>Votre panier est vide</p>
      } @else {
        @for (item of cartItems(); track item.productId) {
          <p-card class="mb-2">
            <div class="flex gap-3">
              <div>
                <h3 class="font-bold">{{ item.product.name }}</h3>
                <p>Prix: €{{ item.product.price }}</p>
                <p>Quantité: {{ item.quantity }}</p>
                <p>Total: €{{ item.product.price * item.quantity }}</p>
              </div>
              <div class="ml-auto">
                <button pButton label="Supprimer" class="p-button-danger" (click)="removeItem(item.productId)"></button>
              </div>
            </div>
          </p-card>
        }
      }
    </div>
  `,
})
export class CartComponent {
  private cartService = inject(CartService);
  cartItems = this.cartService.cart;

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }
}
