package com.example.bookingcar.ws.dto;

import lombok.Builder;
import java.util.List;

@Builder
public record OwnerDto(
        Long id,
        String firstName,
        String lastName,
        String email,
        String phoneNumber,
        String companyName,
        List<VehicleDto> vehicles
) {
}
