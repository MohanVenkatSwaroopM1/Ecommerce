package com.ecommerce.service;

import java.util.List;

import com.ecommerce.dto.CartDTO;
import com.ecommerce.dto.OrderDTO;

public interface CartService {

    CartDTO addToCart(Long userId, Long productId, int quantity);
    
    List<CartDTO> getCart(Long userId);

    CartDTO updateQuantity(Long cartItemId, int quantity);

    void removeFromCart(Long cartItemId);

    List<OrderDTO> buyNow(Long userId);
}
