package com.prateek.fitfuel.controller;

import com.prateek.fitfuel.dto.FitFuelDto;
import com.prateek.fitfuel.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingService bookingService;

    // POST /api/bookings — book a meal
    @PostMapping
    public ResponseEntity<FitFuelDto.BookingResponse> bookMeal(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody FitFuelDto.BookingRequest request) {
        return ResponseEntity.ok(
                bookingService.bookMeal(userDetails.getUsername(), request));
    }

    // GET /api/bookings/my — get my bookings
    @GetMapping("/my")
    public ResponseEntity<List<FitFuelDto.BookingResponse>> getMyBookings(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(bookingService.getMyBookings(userDetails.getUsername()));
    }

    // GET /api/bookings/nutrition?date=2026-04-24 — daily nutrition dashboard
    @GetMapping("/nutrition")
    public ResponseEntity<FitFuelDto.NutritionSummary> getDailyNutrition(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return ResponseEntity.ok(
                bookingService.getDailyNutrition(userDetails.getUsername(), date));
    }

    // DELETE /api/bookings/{id}/cancel
    @DeleteMapping("/{id}/cancel")
    public ResponseEntity<Void> cancelBooking(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        bookingService.cancelBooking(userDetails.getUsername(), id);
        return ResponseEntity.noContent().build();
    }
}
