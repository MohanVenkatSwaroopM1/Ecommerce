package com.ecommerce.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.ecommerce.dto.CartDTO;
import com.ecommerce.dto.OrderDTO;
import com.ecommerce.service.CartServiceImpl;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartControllerImpl implements CartController {

    private final CartServiceImpl cartService;

    public CartControllerImpl(CartServiceImpl cartService) {
        this.cartService = cartService;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<List<CartDTO>> getCart(@PathVariable Long userId) {
        List<CartDTO> cart = cartService.getCart(userId);
        return ResponseEntity.ok(cart);
    }

    @PostMapping("/{userId}")
    public ResponseEntity<CartDTO> addToCart(@PathVariable Long userId,
                              @RequestParam Long productId,
                              @RequestParam int quantity) {
        CartDTO cartItem = cartService.addToCart(userId, productId, quantity);
        return ResponseEntity.status(HttpStatus.CREATED).body(cartItem);
    }

    @PutMapping("/{cartItemId}")
    public ResponseEntity<CartDTO> updateQuantity(@PathVariable Long cartItemId,
                                   @RequestParam int quantity) {
        CartDTO cartItem = cartService.updateQuantity(cartItemId, quantity);
        return ResponseEntity.ok(cartItem);
    }

    @DeleteMapping("/{cartItemId}")
    public ResponseEntity<Void> removeFromCart(@PathVariable Long cartItemId) {
        cartService.removeFromCart(cartItemId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{userId}/checkout")
    public ResponseEntity<List<OrderDTO>> buyNow(@PathVariable Long userId) {
        List<OrderDTO> orders = cartService.buyNow(userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(orders);
    }
}
