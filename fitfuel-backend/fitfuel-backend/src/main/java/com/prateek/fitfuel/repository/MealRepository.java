package com.prateek.fitfuel.repository;

import com.prateek.fitfuel.model.Meal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MealRepository extends JpaRepository<Meal, Long> {
    List<Meal> findByDietTypeAndAvailableTrue(String dietType);
    List<Meal> findByFitnessGoalTagAndAvailableTrue(String fitnessGoalTag);
    List<Meal> findByDietTypeAndFitnessGoalTagAndAvailableTrue(String dietType, String fitnessGoalTag);
    List<Meal> findByLocationAndAvailableTrue(String location);
    List<Meal> findByAvailableTrue();
}
