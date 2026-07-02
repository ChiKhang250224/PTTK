package com.pttk.backend.controller;
import com.pttk.backend.entity.*;
import com.pttk.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/customer")
@CrossOrigin(origins = "*")
public class CustomerController {

    @Autowired private WishlistRepository wishlistRepository;
    @Autowired private ReviewRepository reviewRepository;
    @Autowired private AddressRepository addressRepository;
    @Autowired private OrderRepository orderRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private DiscountRepository discountRepository;
    @Autowired private CartRepository cartRepository;
    @Autowired private ProductRepository productRepository;

    @GetMapping("/profile/{userId}")
    public User getProfile(@PathVariable Long userId) { return userRepository.findById(userId).orElse(null); }
    
    @PutMapping("/profile/{userId}")
    public User updateProfile(@PathVariable Long userId, @RequestBody Customer customer) {
        customer.setId(userId);
        return userRepository.save(customer);
    }

    @GetMapping("/wishlist/{userId}")
    public List<Wishlist> getWishlist(@PathVariable Long userId) { return wishlistRepository.findByUserId(userId); }
    
    @PostMapping("/wishlist")
    public Wishlist toggleWishlist(@RequestBody Wishlist req) {
        Wishlist exist = wishlistRepository.findByUserIdAndProductId(req.getUserId(), req.getProductId());
        if(exist != null) {
            wishlistRepository.delete(exist);
            return null; // Removed
        }
        return wishlistRepository.save(req);
    }

    @GetMapping("/reviews/{productId}")
    public List<Review> getReviews(@PathVariable Long productId) { return reviewRepository.findByProductId(productId); }
    
    @GetMapping("/reviews/{productId}/average")
    public double calcAvgRating(@PathVariable Long productId) {
        List<Review> reviews = reviewRepository.findByProductId(productId);
        if (reviews == null || reviews.isEmpty()) return 0.0;
        double sum = 0;
        for (Review r : reviews) sum += r.getRating();
        return Math.round((sum / reviews.size()) * 10.0) / 10.0;
    }

    @PostMapping("/reviews")
    public Review addReview(@RequestBody Review r) { return reviewRepository.save(r); }

    @GetMapping("/addresses/{userId}")
    public List<Address> getAddresses(@PathVariable Long userId) { return addressRepository.findByUserId(userId); }
    
    @PostMapping("/addresses")
    public Address addAddress(@RequestBody Address a) { return addressRepository.save(a); }

    @PostMapping("/discount/check")
    public Discount checkDiscount(@RequestBody Map<String, String> req) {
        return discountRepository.findByCode(req.get("code"));
    }

    @GetMapping("/orders/{userId}")
    public List<Order> getMyOrders(@PathVariable Long userId) {
        List<Order> all = orderRepository.findAll();
        all.removeIf(o -> !o.getUserId().equals(userId));
        return all;
    }
    
    @PutMapping("/orders/{orderId}/cancel")
    public Order cancelOrder(@PathVariable Long orderId) {
        Order o = orderRepository.findById(orderId).orElse(null);
        if(o != null) {
            o.setStatus("CANCELLED");
            return orderRepository.save(o);
        }
        return null;
    }

    @PutMapping("/orders/{orderId}/refund")
    public Order requestRefund(@PathVariable Long orderId, @RequestBody Map<String, String> req) {
        Order o = orderRepository.findById(orderId).orElse(null);
        if(o != null) {
            o.setStatus("RETURN_REQUESTED");
            o.setRefundReason(req.get("reason"));
            o.setRefundImageUrl(req.get("imageUrl"));
            return orderRepository.save(o);
        }
        return null;
    }

    @GetMapping("/cart/{userId}")
    public Cart getCart(@PathVariable Long userId) {
        Cart cart = cartRepository.findByUserId(userId);
        if (cart == null) {
            cart = new Cart();
            cart.setUserId(userId);
            cart.setItems(new java.util.ArrayList<>());
            cart = cartRepository.save(cart);
        }
        return cart;
    }

    @PostMapping("/cart/{userId}/add")
    public Cart addToCart(@PathVariable Long userId, @RequestBody Map<String, Object> req) {
        Cart cart = getCart(userId);
        Long productId = Long.valueOf(req.get("productId").toString());
        Integer quantity = req.containsKey("quantity") ? Integer.valueOf(req.get("quantity").toString()) : 1;
        
        boolean found = false;
        for (CartItem item : cart.getItems()) {
            if (item.getProduct().getId().equals(productId)) {
                item.setQuantity(item.getQuantity() + quantity);
                found = true;
                break;
            }
        }
        if (!found) {
            Product p = productRepository.findById(productId).orElse(null);
            if (p != null) {
                CartItem newItem = new CartItem();
                newItem.setCartId(cart.getId());
                newItem.setProduct(p);
                newItem.setQuantity(quantity);
                cart.getItems().add(newItem);
            }
        }
        return cartRepository.save(cart);
    }

    @DeleteMapping("/cart/{userId}/remove/{productId}")
    public Cart removeCartItem(@PathVariable Long userId, @PathVariable Long productId) {
        Cart cart = getCart(userId);
        cart.getItems().removeIf(item -> item.getProduct().getId().equals(productId));
        return cartRepository.save(cart);
    }

    @DeleteMapping("/cart/{userId}/clear")
    public void clearCart(@PathVariable Long userId) {
        Cart cart = cartRepository.findByUserId(userId);
        if (cart != null) {
            cart.getItems().clear();
            cartRepository.save(cart);
        }
    }
}
