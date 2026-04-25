package com.prateek.fitfuel.service;

import com.prateek.fitfuel.dto.FitFuelDto;
import com.prateek.fitfuel.exception.FitFuelException;
import com.prateek.fitfuel.model.User;
import com.prateek.fitfuel.repository.UserRepository;
import com.prateek.fitfuel.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService implements UserDetailsService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    public FitFuelDto.AuthResponse register(FitFuelDto.RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername()))
            throw new FitFuelException("Username already taken");
        if (userRepository.existsByEmail(request.getEmail()))
            throw new FitFuelException("Email already registered");

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .weight(request.getWeight())
                .height(request.getHeight())
                .fitnessGoal(request.getFitnessGoal())
                .dietType(request.getDietType())
                .role(User.Role.ATHLETE)
                .build();

        userRepository.save(user);
        String token = jwtUtil.generateToken(user.getUsername());

        FitFuelDto.AuthResponse response = new FitFuelDto.AuthResponse();
        response.setToken(token);
        response.setUsername(user.getUsername());
        response.setRole(user.getRole().name());
        response.setMessage("Registration successful! Welcome to FitFuel.");
        return response;
    }

    public FitFuelDto.AuthResponse login(FitFuelDto.LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new FitFuelException("User not found"));

        String token = jwtUtil.generateToken(user.getUsername());

        FitFuelDto.AuthResponse response = new FitFuelDto.AuthResponse();
        response.setToken(token);
        response.setUsername(user.getUsername());
        response.setRole(user.getRole().name());
        response.setMessage("Login successful!");
        return response;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

        return org.springframework.security.core.userdetails.User.builder()
                .username(user.getUsername())
                .password(user.getPassword())
                .roles(user.getRole().name())
                .build();
    }
}
