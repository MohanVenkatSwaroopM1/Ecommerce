import { Component, inject } from '@angular/core';
import { Product } from '../../../model/product-model/product';
import { ProductService } from '../../../service/product-service/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-product',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './update-product.component.html',
  styleUrls: ['./update-product.component.css']
})
export class UpdateProductComponent {
  
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  productForm!: FormGroup;
  productId!: number;
  product!: Product;
  selectedFile: File | null = null;
  submitMessage: string | null = null;
  baseUrl: string = 'http://localhost:8083';

  constructor() {
    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      productDescription: [''],
      quantity: [null, [Validators.required, Validators.min(0)]],
      price: [null, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      imageFile: ['']
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.productId = +id;
        this.productService.getProductById(this.productId).subscribe({
          next: (data) => {
            this.product = { ...data, imageUrl: this.baseUrl + data.imageUrl };
            this.productForm.patchValue(this.product);
          },
          error: (err) => console.error('Error fetching product', err)
        });
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  updateProduct(): void {
    if (this.productForm.valid) {
      const updatedProduct = { ...this.product, ...this.productForm.value };
      
      this.productService.updateProduct(this.productId, updatedProduct, this.selectedFile).subscribe({
        next: (response) => {
          this.submitMessage = 'Product updated successfully!';
          console.log('Product updated:', response);
          this.router.navigate(['/admin/dashboard']);
        },
        error: (error) => {
          this.submitMessage = 'Failed to update product.';
          console.error('Error updating product:', error);
        }
      });
    } else {
      this.submitMessage = 'Please fill out all required fields.';
    }
  }

  
  goBack(): void {
    this.router.navigate(['/admin-dashboard']);
  }
}