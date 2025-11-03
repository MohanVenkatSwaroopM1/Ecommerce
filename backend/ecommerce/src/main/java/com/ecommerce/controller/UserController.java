package com.ecommerce.controller;

import com.ecommerce.dto.UserRequest;
import com.ecommerce.dto.UserSignUpDTO;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:4200")
public interface UserController {
    ResponseEntity<?> authenticate(UserRequest userRequest);
    ResponseEntity<?> registerUser(@Valid UserSignUpDTO userSignUp);
}