package com.ecommerce.repository;

import static org.junit.jupiter.api.Assertions.*;

import java.math.BigDecimal;
import java.util.List;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import com.ecommerce.model.Product;

@DataJpaTest
@DisplayName("Product-Repository-Testing")
class ProductRepositoryTestCase {
	
	@Autowired
	private ProductRepository productRepository;
	
	@Autowired
	private TestEntityManager testEntityManager;

	@Test
	@DisplayName("Testing the findByProductNameContainingIgnoreCase positive case")
	void test_findByProductNameContainingIgnoreCase() {
		Product product1 = new Product();
		product1.setProductName("Laptop Pro");
		product1.setProductDescription("High-performance laptop.");
		product1.setQuantity(10L);
		product1.setPrice(BigDecimal.valueOf(1500.00));
		product1.setCategory("Electronics");
		
		Product product2 = new Product();
		product2.setProductName("Smartphone");
		product2.setProductDescription("Latest smartphone model.");
		product2.setQuantity(50L);
		product2.setPrice(BigDecimal.valueOf(900.00));
		product2.setCategory("Electronics");

		testEntityManager.persist(product1);
		testEntityManager.persist(product2);
		testEntityManager.flush(); 

		String searchQuery = "pro";

		List<Product> foundProducts = productRepository.findByProductNameContainingIgnoreCase(searchQuery);

		assertNotNull(foundProducts);
		assertEquals(1, foundProducts.size(), "Should find exactly one product");
		assertEquals("Laptop Pro", foundProducts.get(0).getProductName());
		
	}
	
	@Test
	@DisplayName("Testing the findByProductNameContainingIgnoreCase with no match")
	void test_findByProductNameContainingIgnoreCase_NoMatch() {
		Product product = new Product();
		product.setProductName("Tablet");
		product.setProductDescription("Portable tablet.");
		product.setQuantity(20L);
		product.setPrice(BigDecimal.valueOf(450.00));
		product.setCategory("Electronics");
		
		testEntityManager.persist(product);
		testEntityManager.flush();

		String searchQuery = "phone"; 

		List<Product> foundProducts = productRepository.findByProductNameContainingIgnoreCase(searchQuery);

		assertNotNull(foundProducts);
		assertTrue(foundProducts.isEmpty(), "The list of products should be empty");
	}

}