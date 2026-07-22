package com.example.demo.service;

import java.util.Optional;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.dto.CustomerDto;
import com.example.demo.dto.LoginRequestDto;
import com.example.demo.entity.Customer;
import com.example.demo.repository.CustomerRepository;

@Service
public class CustomerService {
    private BCryptPasswordEncoder encoder;
    private CustomerRepository customerRepository;

    public CustomerService(BCryptPasswordEncoder encoder, CustomerRepository customerRepository) {
        this.encoder = encoder;
        this.customerRepository = customerRepository;
    }

    // 新規会員登録
    public void register(CustomerDto dto) {
        Customer customer = new Customer();

        customer.setEmail(dto.getEmail());
        customer.setPassword(encoder.encode(dto.getPassword()));
        customer.setName(dto.getName());

        customerRepository.save(customer);

    }

    // ログイン機能
    public Customer login(LoginRequestDto dto) {
        Optional<Customer> customerOpt = customerRepository.findByEmail(dto.getEmail());
        if (customerOpt.isEmpty()) {
            return null;
        }

        Customer customer = customerOpt.get();
        // パスワード照合
        if (encoder.matches(dto.getPassword(), customer.getPassword())) {
            return customer;
        }
        return null;
    }
    // public boolean login(LoginRequestDto dto) {
    // Optional<Customer> customerOpt =
    // customerRepository.findByEmail(dto.getEmail());
    // if (customerOpt.isEmpty()) {
    // return false;
    // }
    // Customer customer = customerOpt.get();

    // // パスワード確認
    // if (customer.getPassword().equals(dto.getPassword())) {
    // return true;

    // }
    // return false;

    // }

    // IDでユーザー取得 マイページ用
    public Customer findById(Long id) {
        return customerRepository.findById(id).orElseThrow(null);
    }

}
