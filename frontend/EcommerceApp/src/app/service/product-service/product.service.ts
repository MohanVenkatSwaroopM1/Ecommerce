import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../../model/product-model/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:8083/api/products';
  private http = inject(HttpClient);

  constructor() { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProductById(productId: number): Observable<Product> {
    const url = `${this.apiUrl}/${productId}`;
    return this.http.get<Product>(url);
  }

  // Uses FormData to match the backend's @ModelAttribute
  addProduct(product: Product, imageFile: File): Observable<Product> {
    const formData = new FormData();
    formData.append('productName', product.productName);
    formData.append('productDescription', product.productDescription);
    formData.append('quantity', product.quantity.toString());
    formData.append('price', product.price.toString());
    formData.append('category', product.category);
    formData.append('imageFile', imageFile);

    return this.http.post<Product>(this.apiUrl, formData);
  }

  // Uses FormData to match the backend's @ModelAttribute
  updateProduct(productId: number, product: Product, imageFile: File | null): Observable<Product> {
    const url = `${this.apiUrl}/${productId}`;
    const formData = new FormData();

    formData.append('productName', product.productName);
    formData.append('productDescription', product.productDescription);
    formData.append('quantity', product.quantity.toString());
    formData.append('price', product.price.toString());
    formData.append('category', product.category);

    if (imageFile) {
      formData.append('imageFile', imageFile);
    }

    return this.http.put<Product>(url, formData);
  }

  deleteProduct(productId: number): Observable<void> {
    const url = `${this.apiUrl}/${productId}`;
    return this.http.delete<void>(url);
  }

  searchProducts(query: string): Observable<Product[]> {
    const params = new HttpParams().set('query', query);
    return this.http.get<Product[]>(`${this.apiUrl}/search`, { params });
  }
}