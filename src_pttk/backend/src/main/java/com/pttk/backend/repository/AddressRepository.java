package com.pttk.backend.repository;
import com.pttk.backend.entity.*;
public interface AddressRepository extends org.springframework.data.jpa.repository.JpaRepository<Address, Long> { java.util.List<Address> findByUserId(Long userId); }
