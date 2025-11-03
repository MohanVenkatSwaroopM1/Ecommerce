package com.ecommerce.mapper;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Component;

import com.ecommerce.dto.CartDTO;
import com.ecommerce.model.Cart;


@Component
public class CartMapper {

    private final ModelMapper modelMapper = new ModelMapper();
    
    
    public CartDTO toDto(Cart cart) {
        return modelMapper.map(cart, CartDTO.class);
    }

    
    public Cart toEntity(CartDTO cartDTO) {
        return modelMapper.map(cartDTO, Cart.class);
    }
}
