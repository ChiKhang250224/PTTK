package com.pttk.backend.controller;
import com.pttk.backend.entity.*;
import com.pttk.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ApiController {
    
    @Autowired private ProductRepository productRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private CustomerRepository customerRepository;
    @Autowired private CategoryRepository categoryRepository;
    @Autowired private CartRepository cartRepository;
    @Autowired private OrderRepository orderRepository;

    @GetMapping("/products")
    public List<Product> getProducts() {
        return productRepository.findAll();
    }
    
    @GetMapping("/products/{id}")
    public Product getProduct(@PathVariable Long id) {
        return productRepository.findById(id).orElse(null);
    }
    
    @PostMapping("/auth/login")
    public User login(@RequestBody java.util.Map<String, String> loginReq) {
        User u = userRepository.findByEmail(loginReq.get("email"));
        if (u != null && u.getPassword().equals(loginReq.get("password"))) {
            return u;
        }
        throw new RuntimeException("Invalid credentials");
    }
    
    @PostMapping("/auth/register")
    public Customer register(@RequestBody Customer customer) {
        return customerRepository.save(customer);
    }
    
    @GetMapping("/cart/{userId}")
    public Cart getCart(@PathVariable Long userId) {
        Cart cart = cartRepository.findByUserId(userId);
        if (cart == null) {
            cart = new Cart();
            cart.setUserId(userId);
            cart = cartRepository.save(cart);
        }
        return cart;
    }
    
    @PostMapping("/order")
    public Order createOrder(@RequestBody Order order) {
        order.setOrderCode("ORD-" + System.currentTimeMillis());
        return orderRepository.save(order);
    }
    
    @PostMapping("/setup")
    public synchronized String setup() {
        if(productRepository.count() == 0) {
            Category c = new Category();
            c.setName("Khô bò");
            c = categoryRepository.save(c);
            
            Product p1 = new Product();
            p1.setName("Khô bò miếng");
            p1.setPrice(new java.math.BigDecimal("150000"));
            p1.setCategoryId(c.getId());
            p1.setImageUrl("https://placehold.co/400x300?text=Kho+Bo");
            productRepository.save(p1);
            
            Product p2 = new Product();
            p2.setName("Khô gà lá chanh");
            p2.setPrice(new java.math.BigDecimal("120000"));
            p2.setCategoryId(c.getId());
            p2.setImageUrl("https://placehold.co/400x300?text=Kho+Ga");
            productRepository.save(p2);
            
            Customer cust = new Customer();
            cust.setEmail("test@gmail.com");
            cust.setPassword("123456");
            cust.setFullName("Test User");
            customerRepository.save(cust);

            Admin admin = new Admin();
            admin.setEmail("admin@gmail.com");
            admin.setPassword("123456");
            admin.setFullName("Admin User");
            userRepository.save(admin);
        }
        return "Setup done";
    }
}
