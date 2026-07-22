package com.example.demo.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Integer id;

    @NotBlank
    String name;

    @NotBlank
    String origin;

    @NotBlank
    String category;

    @NotBlank
    String description;

    @NotNull
    Integer price;

    @NotNull
    Integer stock;

    @NotNull
    @Column(name = "image_url")
    String imageUrl;

    @NotNull
    @Column(name = "is_deleted")
    boolean isDeleted;

    @NotNull
    @Column(name = "created_at")
    LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();

    }

}
