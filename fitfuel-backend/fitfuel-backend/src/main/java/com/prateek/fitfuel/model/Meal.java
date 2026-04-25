package com.prateek.fitfuel.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "meals")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Meal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 1000)
    private String description;

    private String category;     // BREAKFAST, LUNCH, DINNER, SNACK
    private String dietType;     // VEG, NON_VEG, VEGAN

    // Macros
    private Double calories;
    private Double protein;      // grams
    private Double carbs;        // grams
    private Double fats;         // grams

    private Double price;        // INR
    private String location;     // gym/canteen location
    private Boolean available;

    // Fitness goal tags: WEIGHT_LOSS, MUSCLE_GAIN, MAINTENANCE
    private String fitnessGoalTag;
}
