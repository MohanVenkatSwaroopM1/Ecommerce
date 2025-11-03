// admin-dashboard.component.ts
import { Component, inject } from '@angular/core';
import { Product } from '../../model/product-model/product';
import { Router } from '@angular/router';
import { ProductService } from '../../service/product-service/product.service';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../navbar/navbar/navbar.component';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, NavbarComponent, RouterModule], 
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
  
  private productService = inject(ProductService);
  private router = inject(Router);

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
    console.log(`Added ${quantity} of ${product.productName} to cart.`);
    alert(`Added ${quantity} of ${product.productName} to your cart!`);
  }

  buyNow(product: Product): void {
    const quantity = this.getSelectedQuantity(product);
    console.log(`Buying ${quantity} of ${product.productName}.`);
    alert(`Redirecting to checkout for ${quantity} x ${product.productName}.`);
  }

  updateProduct(productId: number): void {
    this.router.navigate(['/admin/update-product', productId]);
  }

  deleteProduct(productId: number): void {
    this.productService.deleteProduct(productId).subscribe(() => {
      this.productList = this.productList.filter(product => product.productId !== productId);
    });
  }
}