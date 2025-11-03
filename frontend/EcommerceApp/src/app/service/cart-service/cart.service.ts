import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart} from '../../model/cart-model/cart';
import { Order } from '../../model/order-model/order';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:8083/api/cart';

  constructor(private http: HttpClient) { }

  getCart(userId: number): Observable<Cart[]> {
    return this.http.get<Cart[]>(`${this.apiUrl}/${userId}`);
  }

 
  addToCart(userId: number, productId: number, quantity: number): Observable<Cart> {
    const params = { productId: productId.toString(), quantity: quantity.toString() };
    return this.http.post<Cart>(`${this.apiUrl}/${userId}`, null, { params });
  }

  updateQuantity(cartItemId: number, quantity: number): Observable<Cart> {
    const params = { quantity: quantity.toString() };
    return this.http.put<Cart>(`${this.apiUrl}/${cartItemId}`, null, { params });
  }

  
  removeFromCart(cartItemId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${cartItemId}`);
  }

 
  buyNow(userId: number): Observable<Order[]> {
    return this.http.post<Order[]>(`${this.apiUrl}/${userId}/checkout`, null);
  }
}
