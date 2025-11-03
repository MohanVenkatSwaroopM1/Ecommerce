package com.ecommerce.mapper;

import com.ecommerce.dto.OrderDTO;
import com.ecommerce.model.Order;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Component;

@Component
public class OrderMapper {
    private final ModelMapper modelMapper = new ModelMapper();
    public Order toEntity(OrderDTO orderDTO) {
        return modelMapper.map(orderDTO, Order.class);
    }
    public OrderDTO toDto(Order order) {
        return modelMapper.map(order, OrderDTO.class);
    }
}
