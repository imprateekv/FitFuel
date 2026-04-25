package com.prateek.fitfuel.service;

import com.prateek.fitfuel.dto.FitFuelDto;
import com.prateek.fitfuel.exception.FitFuelException;
import com.prateek.fitfuel.model.*;
import com.prateek.fitfuel.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final MealBookingRepository bookingRepository;
    private final MealRepository mealRepository;
    private final UserRepository userRepository;
    private final MealService mealService;

    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    public FitFuelDto.BookingResponse bookMeal(String username, FitFuelDto.BookingRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new FitFuelException("User not found"));

        Meal meal = mealRepository.findById(request.getMealId())
                .orElseThrow(() -> new FitFuelException("Meal not found"));

        if (!meal.getAvailable())
            throw new FitFuelException("This meal is not available");

        MealBooking booking = MealBooking.builder()
                .user(user)
                .meal(meal)
                .bookingDate(request.getBookingDate())
                .bookingTime(request.getBookingTime())
                .location(request.getLocation())
                .build();

        return toResponse(bookingRepository.save(booking));
    }

    public List<FitFuelDto.BookingResponse> getMyBookings(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new FitFuelException("User not found"));
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().map(this::toResponse).toList();
    }

    public FitFuelDto.NutritionSummary getDailyNutrition(String username, LocalDate date) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new FitFuelException("User not found"));

        List<MealBooking> bookings = bookingRepository
                .findConfirmedBookingsForDate(user.getId(), date);

        double totalCalories = bookings.stream().mapToDouble(b -> b.getMeal().getCalories()).sum();
        double totalProtein  = bookings.stream().mapToDouble(b -> b.getMeal().getProtein()).sum();
        double totalCarbs    = bookings.stream().mapToDouble(b -> b.getMeal().getCarbs()).sum();
        double totalFats     = bookings.stream().mapToDouble(b -> b.getMeal().getFats()).sum();

        FitFuelDto.NutritionSummary summary = new FitFuelDto.NutritionSummary();
        summary.setDate(date);
        summary.setTotalCalories(totalCalories);
        summary.setTotalProtein(totalProtein);
        summary.setTotalCarbs(totalCarbs);
        summary.setTotalFats(totalFats);
        summary.setTotalMeals(bookings.size());
        summary.setMeals(bookings.stream().map(this::toResponse).toList());
        return summary;
    }

    public void cancelBooking(String username, Long bookingId) {
        MealBooking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new FitFuelException("Booking not found"));

        if (!booking.getUser().getUsername().equals(username))
            throw new FitFuelException("Unauthorized to cancel this booking");

        booking.setStatus(MealBooking.BookingStatus.CANCELLED);
        bookingRepository.save(booking);
    }

    private FitFuelDto.BookingResponse toResponse(MealBooking b) {
        FitFuelDto.BookingResponse r = new FitFuelDto.BookingResponse();
        r.setId(b.getId());
        r.setMealName(b.getMeal().getName());
        r.setCalories(b.getMeal().getCalories());
        r.setProtein(b.getMeal().getProtein());
        r.setCarbs(b.getMeal().getCarbs());
        r.setFats(b.getMeal().getFats());
        r.setBookingDate(b.getBookingDate());
        r.setBookingTime(b.getBookingTime());
        r.setLocation(b.getLocation());
        r.setStatus(b.getStatus().name());
        r.setCreatedAt(b.getCreatedAt().format(FORMATTER));
        return r;
    }
}
