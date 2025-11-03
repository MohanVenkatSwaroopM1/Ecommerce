import { Component, inject } from '@angular/core';
import { Order } from '../../../model/order-model/order';
import { OrderService } from '../../../service/order-service/order.service';
import { CommonModule, DatePipe } from '@angular/common';
import { NavbarComponent } from '../../../navbar/navbar/navbar.component';
import { AuthService } from '../../../service/auth/auth.service';

@Component({
  selector: 'app-view-orders-customer',
  imports: [CommonModule, DatePipe, NavbarComponent],
  templateUrl: './view-orders-customer.component.html',
  styleUrl: './view-orders-customer.component.css'
})
export class ViewOrdersCustomerComponent {
  orders!: Order[];
  userId!: number;
  orderService = inject(OrderService);
  authService=inject(AuthService);
  baseUrl = 'http://localhost:8083';

  


  ngOnInit() {
    const userId = this.authService.getLoggedInUserId();
    if (userId) {
      this.userId = Number(userId);
      this.orderService.getOrderHistoryByUserId(this.userId).subscribe((data) => {
        this.orders = data.map(order => {
          let dateArray: number[];
          if (Array.isArray(order.orderDate)) {
            dateArray = order.orderDate.map(Number);
          } else if (typeof order.orderDate === 'string') {
            dateArray = order.orderDate.split(',').map(Number);
          } else {
            dateArray = [];
          }
          const [year, month, day, hour, minute, second, nanoseconds] = dateArray;
          
          const jsDate = new Date(year, month - 1, day, hour, minute, second, nanoseconds ? nanoseconds / 1000000 : 0);

          return {
            ...order,
            orderDate: jsDate.toISOString()
          };
        });
      });
    }
  }
}
