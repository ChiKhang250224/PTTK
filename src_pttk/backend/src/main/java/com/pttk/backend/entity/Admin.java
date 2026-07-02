package com.pttk.backend.entity;
import jakarta.persistence.*;



@Entity
@Table(name = "admins")


public class Admin extends User {
    private String role = "ADMIN";
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}
