package com.ecommerce.service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import com.ecommerce.dto.ProductDTO;
import com.ecommerce.exception.ProductNotFoundException;
import com.ecommerce.mapper.ProductMapper;
import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    private final String UPLOAD_DIR = "./images/"; 

    public ProductServiceImpl(ProductRepository productRepository, ProductMapper productMapper) {
        this.productRepository = productRepository;
        this.productMapper = productMapper;
    }

    @Override
    public List<ProductDTO> getProducts() {
        List<Product> products = productRepository.findAll();
        return products.stream().map(productMapper::toDTO).toList();
    }
    
    @Override
	public ProductDTO getProductById(Long productId) {
        Product product = productRepository.findById(productId)
            .orElseThrow(() -> new ProductNotFoundException("Product not found with ID: " + productId));
		return productMapper.toDTO(product);
	}

    @Override
    public ProductDTO addProduct(ProductDTO productDTO) {
        Product product = productMapper.toEntity(productDTO);
        handleImageUpload(productDTO, product);
        Product savedProduct = productRepository.save(product);
        return productMapper.toDTO(savedProduct);
    }

    @Override
    public void deleteProduct(Long productId) {
        Product product = productRepository.findById(productId)
            .orElseThrow(() -> new ProductNotFoundException("Product not found with ID: " + productId));
        
        deleteImageFile(product.getImageUrl());
        productRepository.delete(product);
    }

    @Override
    public ProductDTO updateProduct(Long productId, ProductDTO productDTO) {
        Product existingProduct = productRepository.findById(productId)
            .orElseThrow(() -> new ProductNotFoundException("Product not found with ID: " + productId));
        
        if (productDTO.getImageFile() != null && !productDTO.getImageFile().isEmpty()) {
            deleteImageFile(existingProduct.getImageUrl());
            handleImageUpload(productDTO, existingProduct);
        }
        
        existingProduct.setCategory(productDTO.getCategory());
        existingProduct.setPrice(productDTO.getPrice());
        existingProduct.setProductDescription(productDTO.getProductDescription());
        existingProduct.setProductName(productDTO.getProductName());
        existingProduct.setQuantity(productDTO.getQuantity());

        Product updatedProduct = productRepository.save(existingProduct);
        return productMapper.toDTO(updatedProduct);
    }

    private void handleImageUpload(ProductDTO productDTO, Product product) {
        if (productDTO.getImageFile() != null && !productDTO.getImageFile().isEmpty()) {
            String fileName = StringUtils.cleanPath(productDTO.getImageFile().getOriginalFilename());
            try {
                File uploadDir = new File(UPLOAD_DIR);
                if (!uploadDir.exists()) {
                    uploadDir.mkdirs();
                }
                String uniqueFileName = UUID.randomUUID().toString() + "_" + fileName;
                Path filePath = Paths.get(UPLOAD_DIR).resolve(uniqueFileName);
                productDTO.getImageFile().transferTo(filePath);
                product.setImageUrl("/images/" + uniqueFileName);
            } catch (IOException e) {
                throw new RuntimeException("Could not store the file. Error: " + e.getMessage());
            }
        }
    }

    private void deleteImageFile(String imageUrl) {
        if (imageUrl != null && !imageUrl.isEmpty()) {
            try {
                Path imagePath = Paths.get(UPLOAD_DIR, new File(imageUrl).getName());
                Files.deleteIfExists(imagePath);
            } catch (IOException e) {
                System.err.println("Failed to delete image file: " + e.getMessage());
            }
        }
    }

    @Override
    public List<ProductDTO> searchProducts(String query) {
        List<Product> products = productRepository.findByProductNameContainingIgnoreCase(query);
        return products.stream().map(productMapper::toDTO).toList();
    }
}