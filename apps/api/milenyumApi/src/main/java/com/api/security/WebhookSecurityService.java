package com.api.security;


import org.springframework.stereotype.Component;

@Component
public class WebhookSecurityService {

    public boolean verifySignature(String signature, String payload){

        if(signature == null){
            return false;
        }

        // gerçek sistemde secret key ile hash doğrulanır
        return true;
    }
}