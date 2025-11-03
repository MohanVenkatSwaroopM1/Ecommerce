
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CommonModule, CurrencyPipe } from '@angular/common'; 
import { NavbarComponent } from '../../../navbar/navbar/navbar.component';
import { ProductService } from '../../../service/product-service/product.service';
import { AuthService } from '../../../service/auth/auth.service';
import { Product } from '../../../model/product-model/product';
import { CartService } from '../../../service/cart-service/cart.service';


@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [CommonModule, NavbarComponent, CurrencyPipe],
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.css']
})
export class SearchResultsComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  productList!: Product[];

  searchResults: Product[] = [];
    public selectedQuantityMap: Map<number, number> = new Map<number, number>();
  baseUrl = 'http://localhost:8083';
  userId!: number;

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const searchTerm = params['q'];
      if (searchTerm) {
        this.productService.searchProducts(searchTerm).subscribe(products => {
          this.searchResults = products;
        });
      }
    });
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

  isAdmin(): boolean {
    return this.authService.isUserAdmin();
  }

  updateProduct(productId: number): void {
    this.router.navigate(['/admin/update-product', productId]);
  }

   deleteProduct(productId: number): void {
    this.productService.deleteProduct(productId).subscribe(() => {
      this.searchResults = this.searchResults.filter(product => product.productId !== productId);
    });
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