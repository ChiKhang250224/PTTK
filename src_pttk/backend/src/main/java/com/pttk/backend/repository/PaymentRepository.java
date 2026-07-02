package com.pttk.backend.repository;
import com.pttk.backend.entity.*;
public interface PaymentRepository extends org.springframework.data.jpa.repository.JpaRepository<Payment, Long> { Payment findByOrderId(Long orderId); }
