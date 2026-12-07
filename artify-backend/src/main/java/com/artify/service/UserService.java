package com.artify.service;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import com.artify.dto.RegisterRequest;
import com.artify.dto.LoginRequest;
import com.artify.dto.LoginResponse;
import com.artify.entity.User;
import com.artify.enums.Role;
import com.artify.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Register User
    public String register(RegisterRequest request) {

        if (request.getName() == null ||
            request.getName().isBlank() ||
            request.getUsername() == null ||
            request.getUsername().isBlank() ||
            request.getEmail() == null ||
            request.getEmail().isBlank() ||
            request.getPassword() == null ||
            request.getPassword().length() < 8) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Enter valid details and minimum 8 character password"
            );
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT, "Email already registered"
            );
        }

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT, "Username already exists"
            );
        }

        User user = new User();

        user.setName(request.getName());
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());

        user.setPassword(
            passwordEncoder.encode(request.getPassword())
        );

        user.setPhoneNumber(request.getPhoneNumber());
        user.setCity(request.getCity());
        user.setAddress(request.getAddress());
        user.setRole(Role.USER);

        userRepository.save(user);

        return "Registration successful";
    }

    // Login User
    public LoginResponse login(LoginRequest request) {

        User user = userRepository
            .findByEmail(request.getEmail())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            ));

        if (request.getPassword() == null ||
            !passwordEncoder.matches(
                request.getPassword(), user.getPassword())) {

            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            );
        }

        return new LoginResponse(
            user.getUserId(),
            user.getName(),
            user.getUsername(),
            user.getEmail(),
            user.getRole()
        );
    }
}