package com.example.bookingcar.ws.dto;

import lombok.Builder;
import java.time.LocalDateTime;

@Builder
public record MessageDto(
        Long id,
        String fullName,
        String email,
        String content,
        LocalDateTime dateSent
) {}

