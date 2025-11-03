package com.ecommerce.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.dto.UserDTO;
import com.ecommerce.dto.UserRequest;
import com.ecommerce.dto.UserSignUpDTO;
import com.ecommerce.service.UserService;

@RestController
@RequestMapping("/api/auth")
public class UserControllerImpl implements UserController{
	  private final UserService userService;

	    public UserControllerImpl(UserService userService) {
	        this.userService = userService;}

	    @PostMapping("/login")
	    public ResponseEntity<?> authenticate(@RequestBody UserRequest userRequest){
	        UserDTO userDTO=userService.authenticateUser(userRequest.getUserName(), userRequest.getPassword());
	        if(userDTO.getUserName()!=null) {
	            return new ResponseEntity<>(userDTO, HttpStatus.ACCEPTED);
	        } else {
	            return new ResponseEntity<>(HttpStatus.FORBIDDEN);
	        }
	    }


	    @PostMapping("/register")
	    public ResponseEntity<?> registerUser(@RequestBody UserSignUpDTO userSignUp ) {
	        try {
	            userService.registerValidUser(userSignUp);
	            return new ResponseEntity<>(HttpStatus.CREATED);
	        } catch (IllegalArgumentException e) {
	            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
	        } 
	    }
}
