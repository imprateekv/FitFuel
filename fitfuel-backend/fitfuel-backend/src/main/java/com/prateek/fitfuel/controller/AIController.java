package com.prateek.fitfuel.controller;

import com.prateek.fitfuel.dto.FitFuelDto;
import com.prateek.fitfuel.service.AIRecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AIController {

    private final AIRecommendationService aiRecommendationService;

    // POST /api/ai/recommend — get AI meal recommendations
    @PostMapping("/recommend")
    public ResponseEntity<FitFuelDto.AIRecommendationResponse> getRecommendations(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody FitFuelDto.AIRecommendationRequest request) {
        return ResponseEntity.ok(
                aiRecommendationService.getRecommendations(userDetails.getUsername(), request));
    }
}
