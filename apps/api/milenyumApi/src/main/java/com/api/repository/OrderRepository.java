package com.api.repository;

import com.api.entity.OrderInfo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OrderRepository extends JpaRepository<OrderInfo, Long> {

    Optional<OrderInfo> findByConversationId(String conversationId);

    boolean existsByPaymentId(String paymentId);
}
