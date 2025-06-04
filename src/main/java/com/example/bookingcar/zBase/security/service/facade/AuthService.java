package com.example.bookingcar.zBase.security.service.facade;


import com.example.bookingcar.zBase.security.ws.dto.JWTAuthResponse;
import com.example.bookingcar.zBase.security.ws.dto.LoginDto;
import com.example.bookingcar.zBase.security.ws.dto.RegisterDto;

public interface AuthService {
    JWTAuthResponse login(LoginDto loginDto);

    void forgetPassword(String email);

    void resetPassword(String token , String password , String confirmationPassword);

    String register(RegisterDto registerDto);
}
