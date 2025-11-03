package com.ecommerce.repository;

import static org.junit.jupiter.api.Assertions.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import com.ecommerce.model.Order;
import com.ecommerce.model.Product;

@DataJpaTest
@DisplayName("Order-Repository-Testing")
class OrderRepositoryTestCase {

    @Autowired
    private TestEntityManager testEntityManager;

    @Autowired
    private OrderRepository orderRepository;

    @Test
    @DisplayName("Find Order By UserId Positive")
    void test_findOrderByUserId_positive() {
    	
    	
        Product product = new Product();
        product.setProductName("Laptop Pro");
        product.setProductDescription("High-performance laptop.");
        product.setQuantity(10L);
        product.setPrice(BigDecimal.valueOf(1500.00));
        product.setCategory("Electronics");
        Product persistedProduct = testEntityManager.persistAndFlush(product);

        Long userId = 101L; 
        Order order = new Order();
        order.setProduct(persistedProduct);
        order.setOrderDate(LocalDateTime.now());
        order.setUserId(userId);
        testEntityManager.persistAndFlush(order);

    
        List<Order> actualOrders = orderRepository.findByUserId(userId);

        assertNotNull(actualOrders, "The list of orders should not be null.");
        assertFalse(actualOrders.isEmpty(), "The list of orders should not be empty.");
        assertEquals(1, actualOrders.size(), "Should find exactly one order for the user.");
        
        Order foundOrder = actualOrders.get(0);
        assertEquals(userId, foundOrder.getUserId(), "The user ID of the found order should match the search user ID.");
        assertEquals(persistedProduct.getProductId(), foundOrder.getProduct().getProductId(), "The product ID should match.");
    }
    
    @Test
    @DisplayName("Find Order By UserId Negative - No Order Found")
    void test_findOrderByUserId_negative() {
        

        Long nonExistentUserId = 999L;

        List<Order> actualOrders = orderRepository.findByUserId(nonExistentUserId);

        assertNotNull(actualOrders, "The list should not be null, but empty.");
        assertTrue(actualOrders.isEmpty(), "The list of orders should be empty for a non-existent user.");
    }
}