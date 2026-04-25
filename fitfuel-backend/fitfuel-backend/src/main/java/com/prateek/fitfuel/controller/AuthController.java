package com.prateek.fitfuel.controller;

import com.prateek.fitfuel.dto.FitFuelDto;
import com.prateek.fitfuel.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<FitFuelDto.AuthResponse> register(
            @Valid @RequestBody FitFuelDto.RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<FitFuelDto.AuthResponse> login(
            @Valid @RequestBody FitFuelDto.LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
