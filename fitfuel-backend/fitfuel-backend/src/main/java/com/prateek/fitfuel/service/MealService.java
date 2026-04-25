package com.prateek.fitfuel.service;

import com.prateek.fitfuel.dto.FitFuelDto;
import com.prateek.fitfuel.exception.FitFuelException;
import com.prateek.fitfuel.model.Meal;
import com.prateek.fitfuel.repository.MealRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MealService {

    private final MealRepository mealRepository;

    public List<FitFuelDto.MealResponse> getAllMeals() {
        return mealRepository.findByAvailableTrue().stream().map(this::toResponse).toList();
    }

    public List<FitFuelDto.MealResponse> getMealsByDietAndGoal(String dietType, String fitnessGoal) {
        return mealRepository.findByDietTypeAndFitnessGoalTagAndAvailableTrue(dietType, fitnessGoal)
                .stream().map(this::toResponse).toList();
    }

    public List<FitFuelDto.MealResponse> getMealsByLocation(String location) {
        return mealRepository.findByLocationAndAvailableTrue(location)
                .stream().map(this::toResponse).toList();
    }

    public FitFuelDto.MealResponse getMealById(Long id) {
        return mealRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new FitFuelException("Meal not found with id: " + id));
    }

    // Admin only
    public FitFuelDto.MealResponse addMeal(FitFuelDto.MealRequest request) {
        Meal meal = Meal.builder()
                .name(request.getName())
                .description(request.getDescription())
                .category(request.getCategory())
                .dietType(request.getDietType())
                .calories(request.getCalories())
                .protein(request.getProtein())
                .carbs(request.getCarbs())
                .fats(request.getFats())
                .price(request.getPrice())
                .location(request.getLocation())
                .fitnessGoalTag(request.getFitnessGoalTag())
                .available(true)
                .build();
        return toResponse(mealRepository.save(meal));
    }

    public void deleteMeal(Long id) {
        Meal meal = mealRepository.findById(id)
                .orElseThrow(() -> new FitFuelException("Meal not found"));
        meal.setAvailable(false);
        mealRepository.save(meal);
    }

    public FitFuelDto.MealResponse toResponse(Meal meal) {
        FitFuelDto.MealResponse r = new FitFuelDto.MealResponse();
        r.setId(meal.getId());
        r.setName(meal.getName());
        r.setDescription(meal.getDescription());
        r.setCategory(meal.getCategory());
        r.setDietType(meal.getDietType());
        r.setCalories(meal.getCalories());
        r.setProtein(meal.getProtein());
        r.setCarbs(meal.getCarbs());
        r.setFats(meal.getFats());
        r.setPrice(meal.getPrice());
        r.setLocation(meal.getLocation());
        r.setAvailable(meal.getAvailable());
        r.setFitnessGoalTag(meal.getFitnessGoalTag());
        return r;
    }
}
