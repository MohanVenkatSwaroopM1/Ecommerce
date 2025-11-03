package com.ecommerce.repository;

import static org.junit.jupiter.api.Assertions.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import com.ecommerce.model.Cart;
import com.ecommerce.model.Product;

@DataJpaTest
@DisplayName("Cart-Repository-Testing")
class CartRepositoryTestCase {

	@Autowired
	private TestEntityManager testEntityManager;

	@Autowired
	private CartRepository cartRepository;

	@Test
	@DisplayName("Find By UserId - positive")
	void test_findByUserId_positive() {
		Product product = new Product();
		product.setProductName("Laptop Pro");
		product.setProductDescription("High-performance laptop.");
		product.setQuantity(10L);
		product.setPrice(BigDecimal.valueOf(1500.00));
		product.setCategory("Electronics");
		Product persistedProduct = testEntityManager.persistAndFlush(product);

		Long userId = 1L;
		
		Cart cart = new Cart();
		cart.setProduct(persistedProduct);
		cart.setQuantity(2);
		cart.setUserId(userId);
		testEntityManager.persistAndFlush(cart);

		List<Cart> actualCarts = cartRepository.findByUserId(userId);

		assertNotNull(actualCarts, "The list of carts should not be null.");
		assertFalse(actualCarts.isEmpty(), "The list of carts should not be empty.");
		assertEquals(1, actualCarts.size(), "Should find exactly one cart item for the user.");
		assertEquals(userId, actualCarts.get(0).getUserId(), "The user ID of the found cart should match.");
		assertEquals(2, actualCarts.get(0).getQuantity(), "The quantity should match.");
		assertEquals(persistedProduct.getProductId(), actualCarts.get(0).getProduct().getProductId(), "The product ID should match.");
	}
	
	@Test
	@DisplayName("Find By UserId - negative (no items found)")
	void test_findByUserId_negative() {
	    Long nonExistentUserId = 999L;

	    List<Cart> actualCarts = cartRepository.findByUserId(nonExistentUserId);

	    assertNotNull(actualCarts, "The list should not be null, but empty.");
	    assertTrue(actualCarts.isEmpty(), "The list of carts should be empty for a non-existent user.");
	}
	
	@Test
	@DisplayName("Find By UserId and ProductId - positive")
	void test_findByUserIdAndProduct_ProductId_positive() {
		Product product1 = new Product();
		product1.setProductName("Laptop Pro");
		product1.setProductDescription("High-performance laptop.");
		product1.setQuantity(10L);
		product1.setPrice(BigDecimal.valueOf(1500.00));
		product1.setCategory("Electronics");
		Product persistedProduct1 = testEntityManager.persistAndFlush(product1);

		Product product2 = new Product();
		product2.setProductName("Smartphone");
		product2.setProductDescription("Latest smartphone model.");
		product2.setQuantity(50L);
		product2.setPrice(BigDecimal.valueOf(900.00));
		product2.setCategory("Electronics");
		testEntityManager.persistAndFlush(product2);

		Long userId = 1L;
		
		Cart cartItem = new Cart();
		cartItem.setProduct(persistedProduct1);
		cartItem.setQuantity(2);
		cartItem.setUserId(userId);
		testEntityManager.persistAndFlush(cartItem);

		Optional<Cart> foundCart = cartRepository.findByUserIdAndProduct_ProductId(userId, persistedProduct1.getProductId());

		assertTrue(foundCart.isPresent(), "The cart item should be found.");
		assertEquals(cartItem.getCartId(), foundCart.get().getCartId(), "The retrieved cart item should match the one persisted.");
		assertEquals(userId, foundCart.get().getUserId(), "The userId should match.");
		assertEquals(persistedProduct1.getProductId(), foundCart.get().getProduct().getProductId(), "The productId should match.");
	}
	
	@Test
	@DisplayName("Find By UserId and ProductId - negative (not found)")
	void test_findByUserIdAndProduct_ProductId_negative() {
		Product product = new Product();
		product.setProductName("Laptop Pro");
		product.setProductDescription("High-performance laptop.");
		product.setQuantity(10L);
		product.setPrice(BigDecimal.valueOf(1500.00));
		product.setCategory("Electronics");
		testEntityManager.persistAndFlush(product);

		Long userId = 1L;
		Long nonExistentProductId = 999L;

		Optional<Cart> foundCart = cartRepository.findByUserIdAndProduct_ProductId(userId, nonExistentProductId);

		assertFalse(foundCart.isPresent(), "No cart item should be found for the given product ID.");
	}
}