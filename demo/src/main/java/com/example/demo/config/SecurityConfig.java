package com.example.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.disable()) // CORS は WebConfig に任せる
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/customer/register").permitAll()
                        .requestMatchers("/api/customer/login").permitAll()
                        .anyRequest().authenticated())
                .formLogin(login -> login.disable()) // ← /login へのリダイレクトを止める
                .httpBasic(basic -> basic.disable());

        return http.build();
    }

}
