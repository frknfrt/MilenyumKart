package com.api.service;

import com.api.entity.OrderInfo;
import com.api.entity.OrderStatus;
import com.api.repository.OrderRepository;
import com.iyzipay.Options;
import com.iyzipay.model.Payment;
import com.iyzipay.model.PaymentDetail;
import com.iyzipay.request.RetrievePaymentRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class PaymentVerifyService {

    private final OrderRepository orderRepository;

    @Value("${iyzico.api-key}")
    private String apiKey;

    @Value("${iyzico.secret-key}")
    private String secretKey;

    @Value("${iyzico.base-url}")
    private String baseUrl;

    public PaymentVerifyService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public void verify(String paymentId,String conversationId) {

        if(orderRepository.existsByPaymentId(paymentId)){
            return;
        }

        Options options = new Options();
        options.setApiKey(apiKey);
        options.setSecretKey(secretKey);
        options.setBaseUrl(baseUrl);

        RetrievePaymentRequest request = new RetrievePaymentRequest();
        request.setPaymentId(paymentId);
        request.setConversationId(conversationId);

        Payment payment = Payment.retrieve(request, options);

        if("success".equals(payment.getStatus())){

            OrderInfo order = orderRepository
                    .findByConversationId(conversationId)
                    .orElseThrow();

            order.setStatus(OrderStatus.PENDING);

            orderRepository.save(order);
        }
    }
}