import { Component, inject } from '@angular/core';
import { ProductService } from '../../service/product-service/product.service';
import { Product } from '../../model/product-model/product';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from "../../navbar/navbar/navbar.component"; // Import CommonModule for ngIf

@Component({
  selector: 'app-add-products',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NavbarComponent],
  templateUrl: './add-products.component.html',
  styleUrl: './add-products.component.css'
})
export class AddProductsComponent {

  productService = inject(ProductService);

  productform!: FormGroup;
  selectedFile: File | null = null;
  submitMessage: string | null = null;

  constructor(private fb: FormBuilder) {
    this.productform = this.fb.group({
      productName: ['', Validators.required],
      productDescription: [''],
      quantity: [null, [Validators.required, Validators.min(0)]],
      price: [null, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  addProduct(): void {
    if (this.productform.valid && this.selectedFile) {
      const product: Product = this.productform.value;
      
      this.productService.addProduct(product, this.selectedFile).subscribe({
        next: (response) => {
          this.submitMessage = 'Product added successfully!';
          this.productform.reset();
          this.selectedFile = null;
        },
        error: (error) => {
          this.submitMessage = 'Failed to add product.';
          console.error('Error adding product:', error);
        }
      });
    } else {
      this.submitMessage = 'Please fill out all required fields.';
    }
  }
}