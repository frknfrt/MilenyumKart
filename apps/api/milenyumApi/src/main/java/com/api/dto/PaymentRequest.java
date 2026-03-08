package com.api.dto;


import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class PaymentRequest {
    @NotBlank private String plan;
    @NotNull(message = "Amount is required")
    @Positive(message = "Amount must be greater than zero")
    private Double amount;

    @NotBlank private String currency;

    @Valid @NotNull private BuyerDto buyer;
    @Valid @NotNull private CardDto card;

    @Data
    public static class BuyerDto {
        @NotBlank private String name;
        @NotBlank private String email;
        @NotBlank private String phone;
        @NotBlank private String address;
        private String identityNumber;

    }

    @Data
    public static class CardDto {
        @NotBlank private String holderName;
        @NotBlank private String number;
        @NotBlank private String expireMonth;
        @NotBlank private String expireYear;
        @NotBlank private String cvv;
    }

    public String getPlan() {
        return plan;
    }

    public void setPlan(String plan) {
        this.plan = plan;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public Double getAmount() {
        return amount;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public BuyerDto getBuyer() {
        return buyer;
    }

    public void setBuyer(BuyerDto buyer) {
        this.buyer = buyer;
    }

    public CardDto getCard() {
        return card;
    }

    public void setCard(CardDto card) {
        this.card = card;
    }
}