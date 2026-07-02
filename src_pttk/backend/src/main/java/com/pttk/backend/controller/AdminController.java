package com.pttk.backend.controller;
import com.pttk.backend.entity.*;
import com.pttk.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired private ProductRepository productRepository;
    @Autowired private OrderRepository orderRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private DiscountRepository discountRepository;
    @Autowired private SupplierRepository supplierRepository;

    @GetMapping("/suppliers")
    public List<Supplier> getSuppliers() { return supplierRepository.findAll(); }
    @PostMapping("/suppliers")
    public Supplier addSupplier(@RequestBody Supplier s) { return supplierRepository.save(s); }
    @PutMapping("/suppliers/{id}")
    public Supplier updateSupplier(@PathVariable Long id, @RequestBody Supplier s) { s.setId(id); return supplierRepository.save(s); }
    @DeleteMapping("/suppliers/{id}")
    public void deleteSupplier(@PathVariable Long id) { supplierRepository.deleteById(id); }

    @PostMapping("/products")
    public Product addProduct(@RequestBody Product p) { return productRepository.save(p); }
    @PutMapping("/products/{id}")
    public Product updateProduct(@PathVariable Long id, @RequestBody Product p) { p.setId(id); return productRepository.save(p); }
    @DeleteMapping("/products/{id}")
    public void deleteProduct(@PathVariable Long id) { productRepository.deleteById(id); }

    @GetMapping("/orders")
    public List<Order> getOrders() { return orderRepository.findAll(); }
    @PutMapping("/orders/{id}/status")
    public Order updateOrderStatus(@PathVariable Long id, @RequestBody java.util.Map<String, String> req) {
        Order o = orderRepository.findById(id).orElse(null);
        if(o != null) {
            o.setStatus(req.get("status"));
            if (req.containsKey("rejectReason")) {
                o.setRejectReason(req.get("rejectReason"));
            }
            return orderRepository.save(o);
        }
        return null;
    }

    @GetMapping("/users")
    public List<User> getUsers() { return userRepository.findAll(); }

    @GetMapping("/discounts")
    public List<Discount> getDiscounts() { return discountRepository.findAll(); }
    @PostMapping("/discounts")
    public Discount addDiscount(@RequestBody Discount d) { return discountRepository.save(d); }

    @GetMapping("/statistics/revenue")
    public Map<String, Object> getRevenueStats() {
        List<Order> orders = orderRepository.findAll();
        double total = 0;
        for(Order o : orders) {
            if("COMPLETED".equals(o.getStatus())) total += o.getTotalAmount().doubleValue();
        }
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalRevenue", total);
        stats.put("totalOrders", orders.size());
        return stats;
    }

    @GetMapping("/statistics/charts")
    public Map<String, Object> getChartsData() {
        Map<String, Object> data = new HashMap<>();
        
        List<Map<String, Object>> revenueData = new ArrayList<>();
        revenueData.add(Map.of("name", "Jan", "revenue", 1200000));
        revenueData.add(Map.of("name", "Feb", "revenue", 1500000));
        revenueData.add(Map.of("name", "Mar", "revenue", 1000000));
        revenueData.add(Map.of("name", "Apr", "revenue", 2200000));
        
        double total = 0;
        for(Order o : orderRepository.findAll()) {
            if("COMPLETED".equals(o.getStatus())) total += o.getTotalAmount().doubleValue();
        }
        revenueData.add(Map.of("name", "May", "revenue", total > 0 ? total : 2500000));
        data.put("revenueData", revenueData);
        
        List<Map<String, Object>> productData = new ArrayList<>();
        productData.add(Map.of("name", "Khô bò", "value", 400));
        productData.add(Map.of("name", "Khô gà", "value", 300));
        productData.add(Map.of("name", "Khô mực", "value", 200));
        productData.add(Map.of("name", "Khác", "value", 100));
        data.put("productData", productData);
        
        return data;
    }
}
