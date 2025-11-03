package com.ecommerce.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam; 
import org.springframework.web.bind.annotation.RestController;
import com.ecommerce.dto.ProductDTO;
import com.ecommerce.service.ProductService;

@RestController
@RequestMapping("/api")
public class ProductControllerImpl implements ProductController {
	
	private final ProductService productService;
	
	public ProductControllerImpl(ProductService productService) {
		this.productService = productService;
	}
	
	@GetMapping("/products")
	public ResponseEntity<List<ProductDTO>> getProducts() {
		List<ProductDTO> product = productService.getProducts();
		return ResponseEntity.ok(product);
	}
	
	@PostMapping("/products")
	public ResponseEntity<ProductDTO> addProducts(@ModelAttribute ProductDTO productDTO) {
		ProductDTO product = productService.addProduct(productDTO);
		return ResponseEntity.ok(product);
	}

	@DeleteMapping("/products/{productId}")
	public ResponseEntity<Void> deleteProduct(@PathVariable Long productId) {
		productService.deleteProduct(productId);
		return ResponseEntity.noContent().build();
		
	}
	@PutMapping("/products/{productId}")
	public ResponseEntity<ProductDTO> updateProduct(@PathVariable Long productId,@ModelAttribute ProductDTO productDTO) {
		ProductDTO updatedProductDTO=productService.updateProduct(productId,productDTO);
		return ResponseEntity.ok(updatedProductDTO);
	}

	@GetMapping("/products/{productId}")
	public ResponseEntity<ProductDTO>getProductById(@PathVariable Long productId) {
		ProductDTO product = productService.getProductById(productId);
		return ResponseEntity.ok(product);
	}

	@GetMapping("/products/search")
	public ResponseEntity<List<ProductDTO>> searchProducts(@RequestParam String query) {
		List<ProductDTO> products = productService.searchProducts(query);
		return ResponseEntity.ok(products);
	}
}