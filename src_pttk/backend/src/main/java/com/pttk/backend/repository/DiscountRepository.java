package com.pttk.backend.repository;
import com.pttk.backend.entity.*;
public interface DiscountRepository extends org.springframework.data.jpa.repository.JpaRepository<Discount, Long> { Discount findByCode(String code); }
