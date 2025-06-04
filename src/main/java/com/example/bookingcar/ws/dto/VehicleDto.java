package com.example.bookingcar.ws.dto;

import lombok.Builder;

import java.util.List;

@Builder
public record VehicleDto(
        Long id,
        String brand,
        String model,
        String type,
        OwnerDto owner,
        List<ReservationDto> reservations
) {
}
