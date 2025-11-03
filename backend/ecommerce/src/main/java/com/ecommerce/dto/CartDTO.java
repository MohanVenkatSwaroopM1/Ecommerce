package com.ecommerce.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartDTO {

    private Long cartId;

    @NotNull(message = "User ID cannot be null")
    private Long userId;

    @NotNull(message = "Product details cannot be null")
    private ProductDTO product;

    @Min(value = 1, message = "Quantity must be at least 1")
    private int quantity;
}