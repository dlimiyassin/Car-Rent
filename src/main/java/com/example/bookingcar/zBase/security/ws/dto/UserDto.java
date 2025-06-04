package com.example.bookingcar.zBase.security.ws.dto;

import com.example.bookingcar.zBase.security.bean.enums.UserStatus;

import java.util.List;


public record UserDto(
        Long id,
        String firstName,
        String lastName,
        String email,
        String password,
        String phoneNumber,
        boolean enabled,
        UserStatus status,
        List<RoleDto> roleDtos
) {
}