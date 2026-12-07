package com.artify.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.artify.entity.Product;
import com.artify.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Get All Products

    public List<Product> getAllProducts() {

        return productRepository.findAll();
    }

    // Get Product By ID

    public Product getProductById(Long id) {

        return productRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"
                    )
                );
    }

    // Add Product

    @Transactional
    public Product addProduct(Product product) {

        product.setProductId(null);

        validateProduct(product);

        return productRepository.save(product);
    }

    // Update Product

    @Transactional
    public Product updateProduct(Long id, Product product) {

        validateProduct(product);

        Product existingProduct = productRepository
                .findByIdForUpdate(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"
                    )
                );

        existingProduct.setProductName(product.getProductName());

        existingProduct.setDescription(product.getDescription());

        existingProduct.setPrice(product.getPrice());

        existingProduct.setImageUrl(product.getImageUrl());

        existingProduct.setCategoryId(product.getCategoryId());

        existingProduct.setStockQuantity(product.getStockQuantity());

        existingProduct.setHandmade(product.isHandmade());

        return productRepository.save(existingProduct);
    }

    // Delete Product

    @Transactional
    public String deleteProduct(Long id) {

        Product product = productRepository
                .findByIdForUpdate(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"
                    )
                );

        productRepository.delete(product);

        return "Product deleted successfully";
    }

    // Validate Product

    private void validateProduct(Product product) {

        if (product.getPrice() == null ||
            product.getPrice().signum() < 0 ||
            product.getStockQuantity() < 0) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid price or stock quantity"
            );
        }
    }
}