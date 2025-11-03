package com.ecommerce.mapper;

import com.ecommerce.dto.UserDTO;
import com.ecommerce.model.User;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {
    private final ModelMapper modelMapper = new ModelMapper();
    public User toEntity(UserDTO userDTO) {
        return modelMapper.map(userDTO, User.class);
    }
    public UserDTO toDto(User user) {
        return modelMapper.map(user, UserDTO.class);
    }
}
