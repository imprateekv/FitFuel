package com.prateek.fitfuel.controller;

import com.prateek.fitfuel.dto.FitFuelDto;
import com.prateek.fitfuel.service.MealService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/meals")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MealController {

    private final MealService mealService;

    // GET /api/meals — get all available meals
    @GetMapping
    public ResponseEntity<List<FitFuelDto.MealResponse>> getAllMeals() {
        return ResponseEntity.ok(mealService.getAllMeals());
    }

    // GET /api/meals/{id}
    @GetMapping("/{id}")
    public ResponseEntity<FitFuelDto.MealResponse> getMealById(@PathVariable Long id) {
        return ResponseEntity.ok(mealService.getMealById(id));
    }

    // GET /api/meals/filter?dietType=VEG&fitnessGoal=MUSCLE_GAIN
    @GetMapping("/filter")
    public ResponseEntity<List<FitFuelDto.MealResponse>> filterMeals(
            @RequestParam String dietType,
            @RequestParam String fitnessGoal) {
        return ResponseEntity.ok(mealService.getMealsByDietAndGoal(dietType, fitnessGoal));
    }

    // GET /api/meals/location?location=GYM_CANTEEN
    @GetMapping("/location")
    public ResponseEntity<List<FitFuelDto.MealResponse>> getMealsByLocation(
            @RequestParam String location) {
        return ResponseEntity.ok(mealService.getMealsByLocation(location));
    }

    // POST /api/admin/meals — admin only
    @PostMapping("/api/admin/meals")
    public ResponseEntity<FitFuelDto.MealResponse> addMeal(
            @Valid @RequestBody FitFuelDto.MealRequest request) {
        return ResponseEntity.ok(mealService.addMeal(request));
    }

    // DELETE /api/admin/meals/{id} — admin only
    @DeleteMapping("/api/admin/meals/{id}")
    public ResponseEntity<Void> deleteMeal(@PathVariable Long id) {
        mealService.deleteMeal(id);
        return ResponseEntity.noContent().build();
    }
}
