package com.api.service;
import com.api.dto.PaymentRequest;
import com.api.dto.PaymentResponse;
import com.api.entity.OrderInfo;
import com.api.entity.OrderStatus;
import com.api.repository.OrderRepository;
import com.iyzipay.Options;
import com.iyzipay.model.*;
import com.iyzipay.model.Currency;
import com.iyzipay.model.Locale;
import com.iyzipay.request.CreatePaymentRequest;
import com.iyzipay.request.CreateThreedsPaymentRequest;
import com.iyzipay.request.CreateThreedsPaymentRequestV2;
import com.iyzipay.request.RetrievePaymentRequest;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import com.iyzipay.model.Payment;
import java.math.BigDecimal;
import java.util.*;

@Service
public class PaymentService {

    @Value("${iyzico.api-key}")
    private String apiKey;

    @Value("${iyzico.secret-key}")
    private String secretKey;

    @Value("${iyzico.base-url}")
    private String baseUrl;

    @Value("${spring.profiles.active:dev}")
    private String activeProfile;

    private final OrderRepository orderRepository;

    public PaymentService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public PaymentResponse createPayment(PaymentRequest req) {

        Options options = new Options();
        options.setApiKey(apiKey);
        options.setSecretKey(secretKey);
        options.setBaseUrl(baseUrl);

        String conversationId = UUID.randomUUID().toString();

        // ORDER oluştur
        OrderInfo order = new OrderInfo();
        order.setConversationId(conversationId);
        order.setPrice(req.getAmount());
        order.setStatus(OrderStatus.PENDING);

        orderRepository.save(order);

        CreatePaymentRequest request = new CreatePaymentRequest();
        request.setLocale(Locale.TR.getValue());
        request.setConversationId(conversationId);
        request.setPrice(new BigDecimal(req.getAmount()));
        request.setPaidPrice(new BigDecimal(req.getAmount()));
        request.setCurrency(Currency.TRY.name());
        request.setInstallment(1);
        request.setPaymentChannel(PaymentChannel.WEB.name());
        request.setPaymentGroup(PaymentGroup.PRODUCT.name());

        PaymentCard paymentCard = new PaymentCard();
        paymentCard.setCardHolderName(req.getCard().getHolderName());
        paymentCard.setCardNumber(req.getCard().getNumber());
        paymentCard.setExpireMonth(req.getCard().getExpireMonth());
        paymentCard.setExpireYear(req.getCard().getExpireYear());
        paymentCard.setCvc(req.getCard().getCvv());
        paymentCard.setRegisterCard(0);
        request.setPaymentCard(paymentCard);

        Buyer buyer = new Buyer();

        buyer.setId(UUID.randomUUID().toString());
        buyer.setName(req.getBuyer().getName().split(" ")[0]);
        buyer.setSurname(req.getBuyer().getName().contains(" ")
                ? req.getBuyer().getName().substring(req.getBuyer().getName().indexOf(" ") + 1) : "-");

        buyer.setEmail(req.getBuyer().getEmail());
        buyer.setGsmNumber(req.getBuyer().getPhone());
        buyer.setRegistrationAddress(req.getBuyer().getAddress());
        buyer.setCity("Istanbul");
        buyer.setCountry("Turkey");

        if ("dev".equalsIgnoreCase(activeProfile)) {

            buyer.setIdentityNumber("11111111111");
            buyer.setIp("85.34.78.112");

        } else {
            buyer.setIdentityNumber("11111111111");
            //buyer.setIp(httpServletRequest.getRemoteAddr());

        }

        request.setBuyer(buyer);

        Address address = new Address();
        address.setContactName(req.getBuyer().getName());
        address.setCity("Istanbul");
        address.setCountry("Turkey");
        address.setAddress(req.getBuyer().getAddress());

        request.setShippingAddress(address);
        request.setBillingAddress(address);

        List<BasketItem> basketItems = new ArrayList<>();
        BasketItem item = new BasketItem();

        item.setId("REVIEWCARD-" + req.getPlan().toUpperCase());
        item.setName("ReviewCard " + req.getPlan());
        item.setCategory1("NFC & QR Cards");
        item.setItemType(BasketItemType.PHYSICAL.name());
        item.setPrice(new BigDecimal(req.getAmount()));
        basketItems.add(item);
        request.setBasketItems(basketItems);
// Execute payment
Payment payment = Payment.create(request, options);
return PaymentResponse.builder() .success("success".equalsIgnoreCase(payment.getStatus())) .paymentId(payment.getPaymentId()) .conversationId(payment.getConversationId()) .message(payment.getErrorMessage() != null ? payment.getErrorMessage() : "Payment successful") .build();


//        Payment payment = Payment.create(request, options);
//        String basketId = payment.getBasketId();
//        if ("success".equalsIgnoreCase(payment.getStatus())) {
//
//            order.setPaymentId(payment.getPaymentId());
//            orderRepository.save(order);
//
//        }
//
//        // ------------------- 3D Secure Payment Request ----------------------
//        CreateThreedsPaymentRequestV2 threedsRequest = new CreateThreedsPaymentRequestV2();
//        threedsRequest.setLocale(Locale.TR.getValue());
//        threedsRequest.setConversationId(UUID.randomUUID().toString());
//        threedsRequest.setPaymentId(payment.getPaymentId());
//        threedsRequest.setPaidPrice(payment.getPaidPrice());
//        threedsRequest.setBasketId(basketId);
//        threedsRequest.setCurrency(payment.getCurrency());
//
//
//
//        // Execute 3D Secure payment
//        ThreedsPayment threedsPayment = ThreedsPayment.createV2(threedsRequest, options);
//
//        // ------------------- Response ----------------------
//          return PaymentResponse.builder()
//                .success("success".equalsIgnoreCase(threedsPayment.getStatus()))
//                .paymentId(threedsPayment.getPaymentId())
//                .conversationId(threedsPayment.getConversationId())
//                .threeDsToken(threedsPayment.getPaymentId())
//                .message(threedsPayment.getErrorMessage() != null ? threedsPayment.getErrorMessage() : "Payment successful")
//                .build();
    }

//    public String create3DSPayment(PaymentRequest req, HttpServletRequest httpServletRequest) {
//
//        Options options = new Options();
//        options.setApiKey(apiKey);
//        options.setSecretKey(secretKey);
//        options.setBaseUrl(baseUrl);
//
//        String conversationId = UUID.randomUUID().toString();
//
//        Order order = new Order();
//        order.setConversationId(conversationId);
//        order.setPrice(req.getAmount());
//        order.setStatus(OrderStatus.PENDING);
//
//        orderRepository.save(order);
//
//        CreateThreedsPaymentRequest request = new CreateThreedsPaymentRequest();
//
//        request.setLocale(Locale.TR.getValue());
//        request.setConversationId(conversationId);
//        request.setPrice(new BigDecimal(req.getAmount()));
//        request.setPaidPrice(new BigDecimal(req.getAmount()));
//        request.setCurrency(Currency.TRY.name());
//        request.setInstallment(1);
//        request.setBasketId("BASKET-" + conversationId);
//        request.setPaymentChannel(PaymentChannel.WEB.name());
//        request.setPaymentGroup(PaymentGroup.PRODUCT.name());
//
//        ThreedsInitialize threedsInitialize =
//                ThreedsInitialize.create(request, options);
//
//        String html = threedsInitialize.getHtmlContent();
//
//        PaymentCard card = new PaymentCard();
//
//        card.setCardHolderName(req.getCard().getHolderName());
//        card.setCardNumber(req.getCard().getNumber());
//        card.setExpireMonth(req.getCard().getExpireMonth());
//        card.setExpireYear(req.getCard().getExpireYear());
//        card.setCvc(req.getCard().getCvv());
//        card.setRegisterCard(0);
//
//        request.setPaymentCard(card);
//
//        Buyer buyer = new Buyer();
//
//        buyer.setId(UUID.randomUUID().toString());
//        buyer.setName(req.getBuyer().getName());
//        buyer.setSurname("-");
//        buyer.setEmail(req.getBuyer().getEmail());
//        buyer.setGsmNumber(req.getBuyer().getPhone());
//        buyer.setRegistrationAddress(req.getBuyer().getAddress());
//        buyer.setCity("Istanbul");
//        buyer.setCountry("Turkey");
//
//        if("dev".equals(activeProfile)){
//
//            buyer.setIdentityNumber("11111111111");
//            buyer.setIp("85.34.78.112");
//
//        }else{
//
//            buyer.setIp(httpServletRequest.getRemoteAddr());
//
//        }
//
//        request.setBuyer(buyer);
//
//        Address address = new Address();
//
//        address.setContactName(req.getBuyer().getName());
//        address.setCity("Istanbul");
//        address.setCountry("Turkey");
//        address.setAddress(req.getBuyer().getAddress());
//
//        request.setShippingAddress(address);
//        request.setBillingAddress(address);
//
//        BasketItem item = new BasketItem();
//
//        item.setId("ITEM-"+conversationId);
//        item.setName("ReviewCard "+req.getPlan());
//        item.setCategory1("NFC & QR Cards");
//        item.setItemType(BasketItemType.PHYSICAL.name());
//        item.setPrice(new BigDecimal(req.getAmount()));
//
//        request.setBasketItems(List.of(item));
//
//        request.setCallbackUrl("https://yourdomain.com/api/payment/3ds-callback");
//
//        ThreedsInitialize threedsInitialize =
//                ThreedsInitialize.create(request,options);
//
//        return threedsInitialize.getHtmlContent();
//    }
}