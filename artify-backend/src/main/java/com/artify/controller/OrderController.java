package com.artify.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.artify.dto.OrderRequest;
import com.artify.dto.OrderResponse;
import com.artify.entity.Order;
import com.artify.entity.OrderItem;
import com.artify.repository.UserRepository;
import com.artify.service.OrderService;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final UserRepository userRepository;

    public OrderController(
            OrderService orderService,
            UserRepository userRepository) {

        this.orderService = orderService;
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

    @PostMapping("/place")
    public OrderResponse placeOrder(
            Authentication authentication,
            @RequestBody OrderRequest request) {

        return orderService.placeOrder(
            getUserId(authentication), request);
    }

    @GetMapping("/my-orders")
    public List<Order> getUserOrders(
            Authentication authentication) {

        return orderService.getUserOrders(
            getUserId(authentication));
    }

    @GetMapping("/all")
    public List<Order> getAllOrders() {

        return orderService.getAllOrders();
    }

    @GetMapping("/{orderId}/items")
    public List<OrderItem> getOrderItems(
            Authentication authentication,
            @PathVariable Long orderId) {

        boolean admin = authentication
                .getAuthorities()
                .stream()
                .anyMatch(a ->
                    a.getAuthority().equals("ROLE_ADMIN"));

        return orderService.getOrderItems(
            getUserId(authentication), orderId, admin);
    }
}