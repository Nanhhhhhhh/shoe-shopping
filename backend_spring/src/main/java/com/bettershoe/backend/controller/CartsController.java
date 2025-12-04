package com.bettershoe.backend.controller;

import com.bettershoe.backend.dto.MessageResponse;
import com.bettershoe.backend.model.Cart;
import com.bettershoe.backend.model.CartDetail;
import com.bettershoe.backend.model.Shoe;
import com.bettershoe.backend.model.User;
import com.bettershoe.backend.repository.CartDetailRepository;
import com.bettershoe.backend.repository.CartRepository;
import com.bettershoe.backend.repository.ShoeRepository;
import com.bettershoe.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/carts")
public class CartsController {
    @Autowired
    CartRepository cartRepository;

    @Autowired
    CartDetailRepository cartDetailRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    ShoeRepository shoeRepository;

    @Autowired
    com.bettershoe.backend.repository.NotificationRepository notificationRepository;

    @PostMapping("/store")
    @Transactional
    public ResponseEntity<?> store(@RequestBody Map<String, Object> payload) {
        Long userId = Long.valueOf(payload.get("user_id").toString());
        String fullname = (String) payload.get("fullname");
        String adresse = (String) payload.get("adresse");
        String phone = (String) payload.get("phone");
        String paymentMethod = (String) payload.get("paymentMethod");
        Float total = Float.valueOf(payload.get("total").toString());

        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = new Cart();
        cart.setUser(user);
        cart.setFullname(fullname);
        cart.setAdresse(adresse);
        cart.setPhone(phone);
        cart.setPaymentMethod(paymentMethod);
        cart.setTotal(total);
        cart.setStatus("NEW"); // Explicitly set status

        Cart savedCart = cartRepository.save(cart);

        @SuppressWarnings("unchecked")
        List<Map<String, Object>> cartItems = (List<Map<String, Object>>) payload.get("cart_items");
        for (Map<String, Object> item : cartItems) {
            Long shoeId = Long.valueOf(item.get("id").toString());
            Integer qt = Integer.valueOf(item.get("quantity").toString());
            Float itemTotal = Float.valueOf(item.get("price").toString()) * qt;

            Shoe shoe = shoeRepository.findById(shoeId).orElseThrow(() -> new RuntimeException("Shoe not found"));

            CartDetail cartDetail = new CartDetail();
            cartDetail.setCart(savedCart);
            cartDetail.setShoe(shoe);
            cartDetail.setQt(qt);
            cartDetail.setTotal(itemTotal);

            cartDetailRepository.save(cartDetail);
        }

        return ResponseEntity.ok(new MessageResponse("Order placed successfully!"));
    }

    @PutMapping("/{id}/confirm")
    public ResponseEntity<?> confirmOrder(@PathVariable Long id) {
        Cart cart = cartRepository.findById(id).orElseThrow(() -> new RuntimeException("Cart not found"));
        cart.setStatus("PENDING");
        cartRepository.save(cart);

        createNotification(cart.getUser(), "Your order #" + cart.getId() + " has been confirmed and is now pending.");

        return ResponseEntity.ok(new MessageResponse("Order confirmed successfully!"));
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> rejectOrder(@PathVariable Long id) {
        Cart cart = cartRepository.findById(id).orElseThrow(() -> new RuntimeException("Cart not found"));
        cart.setStatus("REJECTED");
        cartRepository.save(cart);

        createNotification(cart.getUser(), "Your order #" + cart.getId() + " has been rejected.");

        return ResponseEntity.ok(new MessageResponse("Order rejected successfully!"));
    }

    @PutMapping("/{id}/deliver")
    public ResponseEntity<?> deliverOrder(@PathVariable Long id) {
        Cart cart = cartRepository.findById(id).orElseThrow(() -> new RuntimeException("Cart not found"));
        cart.setStatus("DELIVERED");
        cartRepository.save(cart);

        createNotification(cart.getUser(), "Your order #" + cart.getId() + " has been delivered.");

        return ResponseEntity.ok(new MessageResponse("Order delivered successfully!"));
    }

    @GetMapping("/status/{status}")
    public List<Cart> getCartsByStatus(@PathVariable String status) {
        return cartRepository.findByStatus(status);
    }

    private void createNotification(User user, String message) {
        com.bettershoe.backend.model.Notification notification = new com.bettershoe.backend.model.Notification();
        notification.setUser(user);
        notification.setMessage(message);
        notificationRepository.save(notification);
    }

    @GetMapping("/user/{userId}")
    public List<Cart> getUserCarts(@PathVariable Long userId) {
        return cartRepository.findByUserId(userId);
    }

    @GetMapping("")
    public List<Cart> getAllCarts() {
        return cartRepository.findAll();
    }
}
