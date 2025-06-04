package com.example.bookingcar.ws.dto;

import com.example.bookingcar.models.enums.PaymentStatus;
import com.example.bookingcar.models.enums.ReservationStatus;
import lombok.Builder;

import java.time.LocalDate;
import java.time.LocalTime;

@Builder
public record ReservationDto(
        Long id,
        LocalDate startDate,
        LocalTime startTime,
        LocalDate endDate,
        String pickup,
        String dropOff,
        ReservationStatus status,
        PaymentStatus payment,
        GuestDto guest,
        VehicleDto vehicle
) {
}
