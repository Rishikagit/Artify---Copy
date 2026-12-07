package com.artify.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.artify.dto.CartRequest;
import com.artify.dto.CartResponse;
import com.artify.entity.Cart;
import com.artify.entity.Product;
import com.artify.repository.CartRepository;
import com.artify.repository.ProductRepository;
import com.artify.repository.UserRepository;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(
            CartRepository cartRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {

        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // ADD TO CART

    @Transactional
    public CartResponse addToCart(
            Long userId, CartRequest request) {

        lockUser(userId);

        if (request.getQuantity() <= 0 ||
                request.getProductId() == null) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid product or quantity"
            );
        }

        Product product = getProduct(request.getProductId());

        Cart cart = cartRepository
                .findByUserIdAndProductId(
                    userId, request.getProductId())
                .orElseGet(Cart::new);

        long quantity = (long) cart.getQuantity()
                + request.getQuantity();

        if (cart.getCartId() == null) {
            quantity = request.getQuantity();
        }

        if (quantity > product.getStockQuantity()) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Not enough stock available"
            );
        }

        cart.setUserId(userId);
        cart.setProductId(product.getProductId());
        cart.setQuantity((int) quantity);

        return convertToResponse(
                cartRepository.save(cart));
    }

    // GET CART

    public List<CartResponse> getCart(Long userId) {

        return cartRepository.findByUserId(userId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // UPDATE QUANTITY

    @Transactional
    public CartResponse updateQuantity(
            Long userId, Long cartId, int quantity) {

        lockUser(userId);

        Cart cart = getOwnedCart(userId, cartId);

        Product product = getProduct(cart.getProductId());

        if (quantity <= 0 ||
                quantity > product.getStockQuantity()) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid quantity or insufficient stock"
            );
        }

        cart.setQuantity(quantity);

        return convertToResponse(
                cartRepository.save(cart));
    }

    // REMOVE PRODUCT

    @Transactional
    public String removeFromCart(Long userId, Long cartId) {

        lockUser(userId);

        Cart cart = getOwnedCart(userId, cartId);

        cartRepository.delete(cart);

        return "Product removed from cart";
    }

    // CLEAR CART

    @Transactional
    public String clearCart(Long userId) {

        lockUser(userId);

        cartRepository.deleteByUserId(userId);

        return "Cart cleared successfully";
    }

    private void lockUser(Long userId) {

        userRepository.findByIdForUpdate(userId)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                    ));
    }

    private Cart getOwnedCart(Long userId, Long cartId) {

        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Cart item not found"
                    ));

        if (!cart.getUserId().equals(userId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Access denied"
            );
        }

        return cart;
    }

    private Product getProduct(Long productId) {

        return productRepository.findById(productId)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"
                    ));
    }

    // CONVERT ENTITY TO DTO

    private CartResponse convertToResponse(Cart cart) {

        Product product = getProduct(cart.getProductId());

        CartResponse response = new CartResponse();

        response.setCartId(cart.getCartId());
        response.setProductId(product.getProductId());
        response.setProductName(product.getProductName());
        response.setImageUrl(product.getImageUrl());
        response.setPrice(product.getPrice());
        response.setQuantity(cart.getQuantity());
        response.setStockQuantity(product.getStockQuantity());

        response.setTotalPrice(
            product.getPrice().multiply(
                java.math.BigDecimal.valueOf(
                    cart.getQuantity())
            )
        );

        return response;
    }
}