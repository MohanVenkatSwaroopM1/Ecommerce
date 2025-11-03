package com.ecommerce.controller;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.ecommerce.dto.ProductDTO;

import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:4200")
public interface ProductController {
	@GetMapping("/products")
	ResponseEntity<List<ProductDTO>>getProducts();
	
	@GetMapping("/products/{productId}")
	ResponseEntity<ProductDTO>getProductById(@PathVariable Long productId);
	
	@PostMapping("/products")
	ResponseEntity<ProductDTO>addProducts(@Valid @ModelAttribute ProductDTO productDTO);
	
	@PutMapping("/products/{productId}")
	ResponseEntity<ProductDTO> updateProduct(@PathVariable Long productId,@Valid @ModelAttribute ProductDTO productDTO);
	
	@DeleteMapping("/products/{productId}")
	ResponseEntity<Void>deleteProduct(@PathVariable Long productId);
	
	@GetMapping("/products/search")
	ResponseEntity<List<ProductDTO>> searchProducts(@RequestParam String query);
}