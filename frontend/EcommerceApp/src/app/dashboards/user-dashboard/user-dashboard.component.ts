import { Component, inject } from '@angular/core';
import { HomepageComponent } from "../homepage/homepage.component";
import { ProductService } from '../../service/product-service/product.service';
import { Router, RouterLink } from '@angular/router';
import { Product } from '../../model/product-model/product';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../navbar/navbar/navbar.component';
import { CartService } from '../../service/cart-service/cart.service';
import { AuthService } from '../../service/auth/auth.service';

@Component({
  selector: 'app-user-dashboard',
  imports: [CommonModule, NavbarComponent],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent {
  private productService = inject(ProductService);
  private router = inject(Router);
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  userId!: number;

  baseUrl = 'http://localhost:8083';
  productList!: Product[];

  public selectedQuantityMap: Map<number, number> = new Map<number, number>();

  ngOnInit() {
    this.productService.getProducts().subscribe((data) => {
      this.productList = data;
      this.productList.forEach(product => {
        this.selectedQuantityMap.set(product.productId, 1);
      });
      console.log(this.productList);
    });

    const loggedInUserId = this.authService.getLoggedInUserId();
    this.userId = loggedInUserId !== null ? Number(loggedInUserId) : 0;
    console.log('Logged in user ID:', this.userId);
  }

  getSelectedQuantity(product: Product): number {
    return this.selectedQuantityMap.get(product.productId) || 1;
  }

  increaseQuantity(product: Product): void {
    const currentQuantity = this.getSelectedQuantity(product);
    if (currentQuantity < product.quantity) {
      this.selectedQuantityMap.set(product.productId, currentQuantity + 1);
    }
  }

  decreaseQuantity(product: Product): void {
    const currentQuantity = this.getSelectedQuantity(product);
    if (currentQuantity > 1) {
      this.selectedQuantityMap.set(product.productId, currentQuantity - 1);
    }
  }

  addToCart(product: Product): void {
    const quantity = this.getSelectedQuantity(product);
    this.cartService.addToCart(this.userId, product.productId, quantity).subscribe({
      next: (response) => {
        console.log(`Added ${quantity} of ${product.productName} to cart.`, response);
        alert(`Added ${quantity} of ${product.productName} to your cart!`);
      },
      error: (error) => {
        console.error('Error adding to cart:', error);
        alert('Failed to add product to cart. Please try again.');
      }
    });
  }

  buyNow(product: Product): void {
    const quantity = this.getSelectedQuantity(product);

    // 1. Add the selected product to the cart
    this.cartService.addToCart(this.userId, product.productId, quantity).subscribe({
      next: (response) => {
        console.log(`Product added to cart successfully. Redirecting to checkout.`, response);
        // 2. Once added, navigate directly to the cart component for checkout
        this.router.navigate(['/view-cart'], { queryParams: { userId: this.userId } });
      },
      error: (error) => {
        console.error('Error adding product for direct purchase:', error);
        alert('Failed to proceed with your order. Please try again.');
      }
    });
  }
}