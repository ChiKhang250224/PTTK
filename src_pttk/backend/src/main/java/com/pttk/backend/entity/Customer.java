package com.pttk.backend.entity;
import jakarta.persistence.*;



@Entity
@Table(name = "customers")


public class Customer extends User {
    private String googleId;
    private Integer loyaltyPoint = 0;
    public String getGoogleId() { return googleId; }
    public void setGoogleId(String googleId) { this.googleId = googleId; }
    public Integer getLoyaltyPoint() { return loyaltyPoint; }
    public void setLoyaltyPoint(Integer loyaltyPoint) { this.loyaltyPoint = loyaltyPoint; }
}
