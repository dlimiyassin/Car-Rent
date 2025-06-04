package com.example.bookingcar.zBase.security.bean.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;

@Getter
public enum UserStatus {

    Enabled("Enabled"),
    Pending("Pending"),
    Disabled("Disabled");

    private final String status;

    UserStatus(String status) {
        this.status = status;
    }

    @JsonValue
    public String toString() {
        return this.status;
    }

    // To handle deserialization of string to enum
    @JsonCreator
    public static UserStatus fromValue(String value) {
        for (UserStatus status : UserStatus.values()) {
            if (status.status.equalsIgnoreCase(value)) {
                return status;
            }
        }
        throw new IllegalArgumentException("Unknown status: " + value);
    }
}
