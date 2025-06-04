package com.example.bookingcar.ws.dto;

import lombok.Builder;

import java.time.LocalDate;

@Builder
public record ReservedDateRangeDto(
        LocalDate startDate,
        LocalDate endDate
) {
}
