package com.ecommerce.controller;

import com.ecommerce.dto.CartDTO;
import com.ecommerce.dto.OrderDTO;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

@CrossOrigin(origins = "http://localhost:4200")
public interface CartController {

    @GetMapping("/{userId}")
    ResponseEntity<List<CartDTO>> getCart(@PathVariable Long userId);

    @PostMapping("/{userId}")
    ResponseEntity<CartDTO> addToCart(@PathVariable Long userId,
                              @RequestParam Long productId,
                              @RequestParam int quantity);

    @PutMapping("/{cartItemId}")
    ResponseEntity<CartDTO> updateQuantity(@PathVariable Long cartItemId,
                                   @RequestParam int quantity);

    @DeleteMapping("/{cartItemId}")
    ResponseEntity<Void> removeFromCart(@PathVariable Long cartItemId);

    @PostMapping("/{userId}/checkout")
    ResponseEntity<List<OrderDTO>> buyNow(@PathVariable Long userId);
}
