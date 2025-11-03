package com.ecommerce.service;

import java.util.List;
import com.ecommerce.dto.OrderDTO;

public interface OrderService {

    List<OrderDTO> getOrderHistoryByUserId(Long userId);
    
    List<OrderDTO> getAllOrders();
}