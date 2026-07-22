package com.example.demo.config;

import java.util.Date;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;

@Component
public class JwtUtil {

    // 署名に使う秘密鍵（最低32バイト必要）
    private final SecretKey secretKey =
            Keys.hmacShaKeyFor("your-secret-key-should-be-long-your-secret-key".getBytes());

    // JWT 発行
    public String generateToken(Long customerId) {
        return Jwts.builder()
                .subject(customerId.toString())
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 3600 * 1000)) // 1時間
                .signWith(secretKey)
                .compact();
    }

    // JWT からユーザーIDを取り出す
    public Long getCustomerId(String token) {
        Claims claims = Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();

        return Long.parseLong(claims.getSubject());
    }
}
