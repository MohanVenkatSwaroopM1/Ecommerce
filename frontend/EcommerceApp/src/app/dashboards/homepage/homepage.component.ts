import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../service/product-service/product.service';
import { CommonModule } from '@angular/common';
import { Product } from '../../model/product-model/product';
import { NavbarComponent } from '../../navbar/navbar/navbar.component';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [CommonModule,NavbarComponent],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css'
})
export class HomepageComponent {
  private productService = inject(ProductService);
  private router = inject(Router);

  baseUrl = 'http://localhost:8083';
  productList!: Product[];
  
  // A Map to store the selected quantity for each product
  public selectedQuantityMap: Map<number, number> = new Map<number, number>();

  ngOnInit() {
    this.productService.getProducts().subscribe((data) => {
      this.productList = data;
      // Initialize the map with a default quantity of 1 for each product
      this.productList.forEach(product => {
        this.selectedQuantityMap.set(product.productId, 1);
      });
      console.log(this.productList);
    });
  }

  // Get the selected quantity from the map for a specific product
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
    this.router.navigate(['/login']);
  }

  buyNow(product: Product): void {
    this.router.navigate(['/login']);
  }
}