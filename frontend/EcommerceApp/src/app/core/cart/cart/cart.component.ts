
import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router'; 
import { CartService } from '../../../service/cart-service/cart.service'; 
import { Cart } from '../../../model/cart-model/cart';  
import { NavbarComponent } from '../../../navbar/navbar/navbar.component'; 

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, NavbarComponent, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  private cartService = inject(CartService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  cartItems: Cart[] = [];
  userId!: number; 
  baseUrl: string = 'http://localhost:8083';

  ngOnInit(): void {
  
    this.route.queryParams.subscribe(params => {
        const userId = params['userId'];
        if (userId) {
            this.userId = +userId;
            this.fetchCart();
        } else {
            console.error('User ID not found in query parameters');
        
            this.router.navigate(['/login']);
        }
    });
  }

  fetchCart(): void {
    this.cartService.getCart(this.userId).subscribe({
      next: (data) => {
        this.cartItems = data.map(item => ({
          ...item,
          product: { ...item.product, imageUrl: this.baseUrl + item.product.imageUrl }
        }));
      },
      error: (err) => console.error('Error fetching cart:', err)
    });
  }

  increaseQuantity(cartItem: Cart): void {
    if (cartItem.quantity < cartItem.product.quantity) {
      this.updateQuantity(cartItem.cartId, cartItem.quantity + 1);
    }
  }

  decreaseQuantity(cartItem: Cart): void {
    if (cartItem.quantity > 1) {
      this.updateQuantity(cartItem.cartId, cartItem.quantity - 1);
    }
  }

  updateQuantity(cartItemId: number, newQuantity: number): void {
    this.cartService.updateQuantity(cartItemId, newQuantity).subscribe({
      next: (response) => {
        const updatedItem = this.cartItems.find(item => item.cartId === cartItemId);
        if (updatedItem) {
          updatedItem.quantity = response.quantity;
        }
      },
      error: (err) => console.error('Error updating quantity:', err)
    });
  }

  removeFromCart(cartItemId: number): void {
    this.cartService.removeFromCart(cartItemId).subscribe({
      next: () => {
        this.cartItems = this.cartItems.filter(item => item.cartId !== cartItemId);
      },
      error: (err) => console.error('Error removing from cart:', err)
    });
  }

  buyNow(): void {
    this.cartService.buyNow(this.userId).subscribe({
      next: (response) => {
        console.log('Checkout successful:', response);
        alert('Checkout successful! Your order has been placed.');
        this.cartItems = [];
        this.router.navigate(['/orders']);
      },
      error: (err) => {
        console.error('Checkout failed:', err);
        alert('Checkout failed. Please try again.');
      }
    });
  }

  get totalCartPrice(): number {
    return this.cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }
}