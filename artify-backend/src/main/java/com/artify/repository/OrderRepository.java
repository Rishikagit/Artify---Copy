package com.artify.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.artify.entity.Order;

public interface OrderRepository
        extends JpaRepository<Order, Long> {

    List<Order> findByUserId(Long userId);

    List<Order> findByUserIdOrderByOrderDateDesc(
            Long userId);

}