package com.ecommerce.service;

import java.util.List;
import com.ecommerce.dto.ProductDTO;

public interface ProductService {
	List<ProductDTO> getProducts();
	ProductDTO addProduct(ProductDTO productDTO);
	void deleteProduct(Long productId);
	ProductDTO updateProduct(Long productId, ProductDTO productDTO);
	ProductDTO getProductById(Long productId);
	List<ProductDTO> searchProducts(String query);
}