package com.prateek.fitfuel.service;

import com.prateek.fitfuel.dto.FitFuelDto;
import com.prateek.fitfuel.model.User;
import com.prateek.fitfuel.repository.MealRepository;
import com.prateek.fitfuel.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AIRecommendationService {

    private final ChatClient.Builder chatClientBuilder;
    private final MealRepository mealRepository;
    private final UserRepository userRepository;
    private final MealService mealService;

    public FitFuelDto.AIRecommendationResponse getRecommendations(
            String username, FitFuelDto.AIRecommendationRequest request) {

        User user = userRepository.findByUsername(username).orElseThrow();

        // Fetch meals matching diet + goal
        List<FitFuelDto.MealResponse> matchingMeals = mealRepository
                .findByDietTypeAndFitnessGoalTagAndAvailableTrue(
                        request.getDietType(), request.getFitnessGoal())
                .stream().map(mealService::toResponse).toList();

        // Build AI prompt
        String prompt = buildPrompt(user, request, matchingMeals);

        // Call Gemini via Spring AI
        ChatClient chatClient = chatClientBuilder.build();
        String aiResponse = chatClient.prompt()
                .user(prompt)
                .call()
                .content();

        FitFuelDto.AIRecommendationResponse response = new FitFuelDto.AIRecommendationResponse();
        response.setRecommendation(aiResponse);
        response.setSuggestedMeals(matchingMeals);
        return response;
    }

    private String buildPrompt(User user, FitFuelDto.AIRecommendationRequest request,
                               List<FitFuelDto.MealResponse> meals) {
        StringBuilder sb = new StringBuilder();
        sb.append("You are FitFuel, an expert gym nutrition assistant. ");
        sb.append("Provide personalized meal recommendations for this athlete:\n\n");
        sb.append("Athlete Profile:\n");
        sb.append("- Fitness Goal: ").append(request.getFitnessGoal()).append("\n");
        sb.append("- Diet Type: ").append(request.getDietType()).append("\n");

        if (request.getCurrentWeight() != null)
            sb.append("- Current Weight: ").append(request.getCurrentWeight()).append(" kg\n");
        if (request.getTargetWeight() != null)
            sb.append("- Target Weight: ").append(request.getTargetWeight()).append(" kg\n");
        if (request.getAdditionalPreferences() != null)
            sb.append("- Preferences: ").append(request.getAdditionalPreferences()).append("\n");

        if (!meals.isEmpty()) {
            sb.append("\nAvailable meals at the gym canteen:\n");
            meals.forEach(m -> sb.append("- ").append(m.getName())
                    .append(" (").append(m.getCalories()).append(" cal, ")
                    .append(m.getProtein()).append("g protein, ₹")
                    .append(m.getPrice()).append(")\n"));
        }

        sb.append("\nProvide: 1) A personalized meal plan recommendation, ");
        sb.append("2) Which meals to prioritize and why, ");
        sb.append("3) Timing advice for meals around workout. ");
        sb.append("Keep response concise, practical, and motivating.");

        return sb.toString();
    }
}
