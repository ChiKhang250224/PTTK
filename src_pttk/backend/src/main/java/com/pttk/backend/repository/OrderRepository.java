package com.pttk.backend.repository;
import com.pttk.backend.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository public interface OrderRepository extends JpaRepository<Order, Long> { java.util.List<Order> findByUserId(Long userId); }
