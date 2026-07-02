package com.pttk.backend.repository;
import com.pttk.backend.entity.*;
public interface ReviewRepository extends org.springframework.data.jpa.repository.JpaRepository<Review, Long> { java.util.List<Review> findByProductId(Long productId); }
