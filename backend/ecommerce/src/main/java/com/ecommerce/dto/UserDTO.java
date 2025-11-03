package com.ecommerce.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {

	 private Long userId;

	 @NotBlank(message = "Username cannot be blank")
	 @Size(min = 3, max = 50, message = "Username must be between 3 and 50 characters")
	 private String userName;

	 @NotBlank(message = "Password cannot be blank")
	 @Size(min = 8, message = "Password must be at least 8 characters long")
	 private String password;

	 @NotBlank(message = "Role cannot be blank")
	 private String role;

	 private boolean isAccountLocked;
}