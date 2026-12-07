package com.artify.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.artify.dto.CartRequest;
import com.artify.dto.CartResponse;
import com.artify.repository.UserRepository;
import com.artify.service.CartService;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;
    private final UserRepository userRepository;

    public CartController(
            CartService cartService,
            UserRepository userRepository) {

        this.cartService = cartService;
        this.userRepository = userRepository;
    }

    private Long getUserId(Authentication authentication) {

        return userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "User not found"
                    ))
                .getUserId();
    }

    @PostMapping("/add")
    public CartResponse addToCart(
            Authentication authentication,
            @RequestBody CartRequest request) {

        return cartService.addToCart(
            getUserId(authentication), request);
    }

    @GetMapping
    public List<CartResponse> getCart(
            Authentication authentication) {

        return cartService.getCart(
            getUserId(authentication));
    }

    @PutMapping("/{cartId}")
    public CartResponse updateQuantity(
            Authentication authentication,
            @PathVariable Long cartId,
            @RequestBody CartRequest request) {

        return cartService.updateQuantity(
            getUserId(authentication),
            cartId,
            request.getQuantity()
        );
    }

    @DeleteMapping("/{cartId}")
    public String removeFromCart(
            Authentication authentication,
            @PathVariable Long cartId) {

        return cartService.removeFromCart(
            getUserId(authentication), cartId);
    }

    @DeleteMapping("/clear")
    public String clearCart(
            Authentication authentication) {

        return cartService.clearCart(
            getUserId(authentication));
    }
}