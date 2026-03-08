package com.api.controller;

import com.api.service.PaymentVerifyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payment")
public class PaymentWebhookController {

    private final PaymentVerifyService verifyService;

    public PaymentWebhookController(PaymentVerifyService verifyService) {
        this.verifyService = verifyService;
    }

    @PostMapping("/callback")
    public ResponseEntity<?> callback(@RequestBody Map<String,Object> body) {

        String paymentId = (String) body.get("paymentId");

      //  verifyService.verify(paymentId);

        return ResponseEntity.ok().build();
    }

    @PostMapping("/3ds-callback")
    public ResponseEntity<String> threeDSCallback(@RequestParam String paymentId,String conversationId) {

        verifyService.verify(paymentId,conversationId);

        return ResponseEntity.ok("Payment completed");
    }
}