package com.ecommerce.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ecommerce.dto.CartDTO;
import com.ecommerce.dto.OrderDTO;
import com.ecommerce.exception.CartItemNotFoundException;
import com.ecommerce.exception.ProductNotFoundException;
import com.ecommerce.mapper.CartMapper;
import com.ecommerce.mapper.OrderMapper;
import com.ecommerce.model.Cart;
import com.ecommerce.model.Order;
import com.ecommerce.model.Product;
import com.ecommerce.repository.CartRepository;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.ProductRepository;

@Service
@Transactional
public class CartServiceImpl implements CartService{

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final CartMapper cartMapper;
    private final OrderMapper orderMapper;

    public CartServiceImpl(CartRepository cartRepository, ProductRepository productRepository, OrderRepository orderRepository, CartMapper cartMapper, OrderMapper orderMapper) {
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
        this.cartMapper = cartMapper;
        this.orderMapper = orderMapper;
    }

    public CartDTO addToCart(Long userId, Long productId, int quantity) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ProductNotFoundException("Product not found with ID: " + productId));

        Optional<Cart> existingCartItem = cartRepository.findByUserIdAndProduct_ProductId(userId, productId);

        Cart cartItem;
        if (existingCartItem.isPresent()) {
            cartItem = existingCartItem.get();
            cartItem.setQuantity(cartItem.getQuantity() + quantity);
        } else {
            cartItem = new Cart();
            cartItem.setUserId(userId);
            cartItem.setProduct(product);
            cartItem.setQuantity(quantity);
        }

        return cartMapper.toDto(cartRepository.save(cartItem));
    }
    
    public List<CartDTO> getCart(Long userId) {
        List<Cart> cartItems = cartRepository.findByUserId(userId);
        return cartItems.stream()
                .map(cartMapper::toDto)
                .collect(Collectors.toList());
    }

    public CartDTO updateQuantity(Long cartItemId, int quantity) {
        Cart cartItem = cartRepository.findById(cartItemId)
                .orElseThrow(() -> new CartItemNotFoundException("Cart item not found with ID: " + cartItemId));
        cartItem.setQuantity(quantity);
        
        return cartMapper.toDto(cartRepository.save(cartItem));
    }

    public void removeFromCart(Long cartItemId) {
        if (!cartRepository.existsById(cartItemId)) {
            throw new CartItemNotFoundException("Cart item not found with ID: " + cartItemId);
        }
        cartRepository.deleteById(cartItemId);
    }

    @Transactional
    public List<OrderDTO> buyNow(Long userId) {
        List<Cart> cartItems = cartRepository.findByUserId(userId);

        if (cartItems.isEmpty()) {
            throw new CartItemNotFoundException("Cart is empty, cannot place an order.");
        }

        List<Order> newOrders = cartItems.stream()
            .map(cartItem -> {
                Product product = productRepository.findById(cartItem.getProduct().getProductId())
                    .orElseThrow(() -> new ProductNotFoundException("Product not found with ID: " + cartItem.getProduct().getProductId()));
                
                if (product.getQuantity() < cartItem.getQuantity()) {
                    throw new IllegalArgumentException("Not enough stock for product: " + product.getProductName());
                }
                product.setQuantity(product.getQuantity() - cartItem.getQuantity());
                productRepository.save(product);

                return Order.builder()
                    .userId(userId)
                    .product(product)
                    .quantity(cartItem.getQuantity())
                    .orderDate(LocalDateTime.now())
                    .build();
            })
            .collect(Collectors.toList());

        orderRepository.saveAll(newOrders);
        cartRepository.deleteAll(cartItems);

        return newOrders.stream()
            .map(orderMapper::toDto)
            .collect(Collectors.toList());
    }
}