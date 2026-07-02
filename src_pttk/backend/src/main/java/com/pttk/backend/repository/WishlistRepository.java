package com.pttk.backend.repository;
import com.pttk.backend.entity.*;
public interface WishlistRepository extends org.springframework.data.jpa.repository.JpaRepository<Wishlist, Long> { java.util.List<Wishlist> findByUserId(Long userId); Wishlist findByUserIdAndProductId(Long userId, Long productId); }
