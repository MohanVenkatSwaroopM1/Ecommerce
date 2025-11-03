package com.ecommerce.mapper;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Component;

import com.ecommerce.dto.ProductDTO;
import com.ecommerce.model.Product;

@Component
public class ProductMapper {
	 private final ModelMapper modelMapper = new ModelMapper();
	 
	    public ProductDTO toDTO(Product product) {
	        return modelMapper.map(product, ProductDTO.class);
	    }
	 
	    public Product toEntity(ProductDTO productDTO) {
	        return modelMapper.map(productDTO, Product.class);
	    }

}
