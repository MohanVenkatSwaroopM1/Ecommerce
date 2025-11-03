import { Component, inject } from '@angular/core';
import { Order } from '../../../model/order-model/order';
import { OrderService } from '../../../service/order-service/order.service';
import { CommonModule, DatePipe } from '@angular/common';
import { NavbarComponent } from "../../../navbar/navbar/navbar.component";

@Component({
  selector: 'app-view-orders',
  standalone: true,
  imports: [CommonModule, DatePipe, NavbarComponent],
  templateUrl: './view-orders.component.html',
  styleUrl: './view-orders.component.css'
})
export class ViewOrdersComponent {
  orders!: Order[];
  orderService = inject(OrderService);
    baseUrl = 'http://localhost:8083';


  ngOnInit() {
    this.orderService.getAllOrders().subscribe((data) => {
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