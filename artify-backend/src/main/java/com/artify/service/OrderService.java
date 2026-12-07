package com.artify.service;

import java.util.List;
import java.util.ArrayList;
import java.util.Comparator;
import java.math.BigDecimal;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.artify.dto.OrderRequest;
import com.artify.dto.OrderResponse;

import com.artify.entity.Cart;
import com.artify.entity.Order;
import com.artify.entity.OrderItem;
import com.artify.entity.Product;

import com.artify.repository.CartRepository;
import com.artify.repository.OrderRepository;
import com.artify.repository.OrderItemRepository;
import com.artify.repository.ProductRepository;
import com.artify.repository.UserRepository;

@Service
public class OrderService {

    private final CartRepository cartRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(
            CartRepository cartRepository,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {

        this.cartRepository = cartRepository;
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // PLACE ORDER

    @Transactional
    public OrderResponse placeOrder(
            Long userId, OrderRequest request) {

        userRepository.findByIdForUpdate(userId)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                    ));

        // VALIDATE SHIPPING ADDRESS

        if (request.getShippingAddress() == null ||
            request.getShippingAddress().isBlank() ||
            request.getShippingAddress().length() > 255) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Enter valid shipping address"
            );
        }

        // VALIDATE PAYMENT METHOD

        String paymentMethod = request.getPaymentMethod();

        if (!"COD".equalsIgnoreCase(paymentMethod) &&
            !"Cash on Delivery".equalsIgnoreCase(paymentMethod)) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Only Cash on Delivery is currently supported"
            );
        }

        // GET USER CART

        List<Cart> cartItems = new ArrayList<>(
                cartRepository.findByUserId(userId));

        if (cartItems.isEmpty()) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Your cart is empty"
            );
        }

        cartItems.sort(
            Comparator.comparing(Cart::getProductId)
        );

        BigDecimal totalAmount = BigDecimal.ZERO;

        List<OrderItem> orderItems = new ArrayList<>();

        // CHECK PRODUCTS AND STOCK

        for (Cart cart : cartItems) {

            Product product = productRepository
                    .findByIdForUpdate(cart.getProductId())
                    .orElseThrow(() ->
                        new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Product not found"
                        ));

            if (cart.getQuantity() <= 0 ||
                cart.getQuantity() >
                    product.getStockQuantity()) {

                throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Insufficient stock for "
                        + product.getProductName()
                );
            }

            // CALCULATE TOTAL PRICE

            BigDecimal itemTotal =
                product.getPrice().multiply(
                    BigDecimal.valueOf(cart.getQuantity())
                );

            totalAmount = totalAmount.add(itemTotal);

            // AUTOMATIC STOCK UPDATE

            int remainingStock =
                product.getStockQuantity()
                    - cart.getQuantity();

            product.setStockQuantity(remainingStock);

            productRepository.save(product);

            // CREATE ORDER ITEM

            OrderItem item = new OrderItem();

            item.setProductId(product.getProductId());
            item.setQuantity(cart.getQuantity());
            item.setPrice(product.getPrice());

            orderItems.add(item);
        }

        // SAVE ORDER

        Order order = new Order();

        order.setUserId(userId);
        order.setTotalAmount(totalAmount);
        order.setPaymentMethod("Cash on Delivery");
        order.setOrderStatus("Confirmed");
        order.setShippingAddress(
            request.getShippingAddress()
        );

        Order savedOrder = orderRepository.save(order);

        // SAVE ORDER ITEMS

        for (OrderItem item : orderItems) {

            item.setOrderId(savedOrder.getOrderId());
        }

        orderItemRepository.saveAll(orderItems);

        // CLEAR CART AFTER SUCCESSFUL ORDER

        cartRepository.deleteByUserId(userId);

        // SEND ORDER RESPONSE

        OrderResponse response = new OrderResponse();

        response.setOrderId(savedOrder.getOrderId());
        response.setTotalAmount(totalAmount);
        response.setOrderStatus(savedOrder.getOrderStatus());
        response.setMessage("Order placed successfully");

        return response;
    }

    // GET USER ORDER HISTORY

    public List<Order> getUserOrders(Long userId) {

        return orderRepository
                .findByUserIdOrderByOrderDateDesc(userId);
    }

    // ADMIN GET ALL ORDERS

    public List<Order> getAllOrders() {

        return orderRepository.findAll();
    }

    // GET ORDER ITEMS

    public List<OrderItem> getOrderItems(
            Long userId, Long orderId, boolean admin) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Order not found"
                    ));

        if (!admin && !order.getUserId().equals(userId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Access denied"
            );
        }

        return orderItemRepository.findByOrderId(orderId);
    }
}