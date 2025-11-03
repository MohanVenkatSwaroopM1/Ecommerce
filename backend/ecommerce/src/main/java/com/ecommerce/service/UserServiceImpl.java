package com.ecommerce.service;

import com.ecommerce.dto.UserDTO;
import com.ecommerce.dto.UserSignUpDTO;
import com.ecommerce.mapper.UserMapper;
import com.ecommerce.model.User;
import com.ecommerce.repository.UserRepository;

import java.util.List;
import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository, UserMapper userMapper,PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
		this.passwordEncoder = passwordEncoder;
        
    }
    
    
    @Override
    public List<User> listOfUsers() {
        return (List<User>) userRepository.findAll();
    }
    
    
    @Override
    public UserDTO authenticateUser(String username, String password) {
        Optional<User> userOptional = userRepository.findByUserName(username);
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            if (passwordEncoder.matches(password, user.getPassword()) && !user.isAccountLocked()) {
                return UserDTO.builder()
                        .userId(user.getUserId())
                        .userName(user.getUserName())
                        .role(user.getRole())
                        .isAccountLocked(user.isAccountLocked())
                        .build();
            }
        }
        return new UserDTO(); 
    }

	@Override
	public void registerValidUser(UserSignUpDTO userSignUp) {
       
        if (userRepository.findByUserName(userSignUp.getUserName()).isPresent()) {
            throw new IllegalArgumentException("Username already exists.");
        }

        User newUser = User.builder()
                .userName(userSignUp.getUserName())
                .password(passwordEncoder.encode(userSignUp.getPassword()))
                .role(userSignUp.getUserRole())
                .isAccountLocked(false)
                .build();

       
        userRepository.save(newUser);
		
	}

	

   
}
