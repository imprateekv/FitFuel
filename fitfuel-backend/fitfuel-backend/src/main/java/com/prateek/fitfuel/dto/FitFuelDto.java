package com.prateek.fitfuel.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public class FitFuelDto {

    // ── Auth ──────────────────────────────────────────────
    @Data
    public static class RegisterRequest {
        @NotBlank private String username;
        @NotBlank @Email private String email;
        @NotBlank @Size(min = 6) private String password;
        private Double weight;
        private Double height;
        private String fitnessGoal;
        private String dietType;
    }

    @Data
    public static class LoginRequest {
        @NotBlank private String username;
        @NotBlank private String password;
    }

    @Data
    public static class AuthResponse {
        private String token;
        private String username;
        private String role;
        private String message;
    }

    // ── Meal ──────────────────────────────────────────────
    @Data
    public static class MealResponse {
        private Long id;
        private String name;
        private String description;
        private String category;
        private String dietType;
        private Double calories;
        private Double protein;
        private Double carbs;
        private Double fats;
        private Double price;
        private String location;
        private Boolean available;
        private String fitnessGoalTag;
    }

    @Data
    public static class MealRequest {
        @NotBlank private String name;
        private String description;
        private String category;
        private String dietType;
        private Double calories;
        private Double protein;
        private Double carbs;
        private Double fats;
        private Double price;
        private String location;
        private String fitnessGoalTag;
    }

    // ── Booking ───────────────────────────────────────────
    @Data
    public static class BookingRequest {
        @NotNull private Long mealId;
        @NotNull private LocalDate bookingDate;
        @NotNull private LocalTime bookingTime;
        @NotBlank private String location;
    }

    @Data
    public static class BookingResponse {
        private Long id;
        private String mealName;
        private Double calories;
        private Double protein;
        private Double carbs;
        private Double fats;
        private LocalDate bookingDate;
        private LocalTime bookingTime;
        private String location;
        private String status;
        private String createdAt;
    }

    // ── Nutrition Dashboard ───────────────────────────────
    @Data
    public static class NutritionSummary {
        private LocalDate date;
        private Double totalCalories;
        private Double totalProtein;
        private Double totalCarbs;
        private Double totalFats;
        private Integer totalMeals;
        private List<BookingResponse> meals;
    }

    // ── AI Recommendation ─────────────────────────────────
    @Data
    public static class AIRecommendationRequest {
        private String fitnessGoal;
        private String dietType;
        private Double currentWeight;
        private Double targetWeight;
        private String additionalPreferences;
    }

    @Data
    public static class AIRecommendationResponse {
        private String recommendation;
        private List<MealResponse> suggestedMeals;
    }
}
