package com.ecommerce.service;

import java.util.List;

import com.ecommerce.dto.UserDTO;
import com.ecommerce.dto.UserSignUpDTO;
import com.ecommerce.model.User;


public interface UserService {
	public List<User> listOfUsers();

	UserDTO authenticateUser(String userName, String password);

	void registerValidUser(UserSignUpDTO userSignUp);
}