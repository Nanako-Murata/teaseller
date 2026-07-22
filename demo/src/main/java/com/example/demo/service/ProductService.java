package com.example.demo.service;

import org.springframework.stereotype.Service;

import com.example.demo.entity.Product;
import com.example.demo.repository.ProductRepository;

@Service
public class ProductService {
    private ProductRepository productRepository;

    public ProductService(ProductRepository produtRepository){
        this.productRepository=produtRepository;

    }

    public Product findById(Long id){
        return productRepository.findById(id).orElseThrow();
    }

}
