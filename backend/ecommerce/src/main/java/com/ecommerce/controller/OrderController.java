package com.ecommerce.controller;

import com.ecommerce.dto.OrderDTO;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@CrossOrigin(origins = "http://localhost:4200")
public interface OrderController {

    @GetMapping("/orders/{userId}")
    ResponseEntity<List<OrderDTO>> getOrderHistoryByUserId(@PathVariable Long userId);

    @GetMapping("/admin/orders")
    ResponseEntity<List<OrderDTO>> getAllOrders();
}
