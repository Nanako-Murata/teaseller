package com.example.demo.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.config.JwtUtil;
import com.example.demo.dto.CustomerDto;
import com.example.demo.dto.LoginRequestDto;
import com.example.demo.entity.Customer;
import com.example.demo.service.CustomerService;

@RestController
@RequestMapping("/api/customer")

public class CustomerController {
    private CustomerService customerService;
    private JwtUtil jwtUtil;

    public CustomerController(CustomerService customerService, JwtUtil jwtUtil) {
        this.customerService = customerService;
        this.jwtUtil = jwtUtil;
    }

    // 新規会員登録
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody CustomerDto dto) {
        try {
            customerService.register(dto);
            return ResponseEntity.ok("登録成功");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("登録失敗");
        }
    }

    // ログイン
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDto dto) {
        Customer customer = customerService.login(dto);

        if (customer == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("login failed");
        }

        // JWT 発行
        String token = jwtUtil.generateToken(customer.getId());

        return ResponseEntity.ok(token);

    }

    // マイページ
    public ResponseEntity<?> mypage(@RequestHeader("Authorization") String authHeader) {

        // "Bearer xxxxx" → "xxxxx" に変換
        String token = authHeader.replace("Bearer ", "");

        // JWT からユーザーIDを取り出す
        Long customerId = jwtUtil.getCustomerId(token);

        // DB からユーザー情報を取得
        Customer customer = customerService.findById(customerId);

        if (customer == null) {
            return ResponseEntity.status(404).body("ユーザーが見つかりません");
        }

        return ResponseEntity.ok(customer);
    }
}