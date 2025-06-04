package com.example.bookingcar.ws.dto;

import lombok.Builder;

import java.time.LocalDateTime;

@Builder
public record GuestDto(
        Long id,
        String name,
        String email,
        String phoneNumber,
        LocalDateTime createdAt
) {
}
