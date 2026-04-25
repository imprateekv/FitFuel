package com.prateek.fitfuel.repository;

import com.prateek.fitfuel.model.MealBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface MealBookingRepository extends JpaRepository<MealBooking, Long> {
    List<MealBooking> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<MealBooking> findByUserIdAndBookingDate(Long userId, LocalDate date);

    @Query("SELECT b FROM MealBooking b WHERE b.user.id = :userId AND b.bookingDate = :date AND b.status = 'CONFIRMED'")
    List<MealBooking> findConfirmedBookingsForDate(Long userId, LocalDate date);
}
