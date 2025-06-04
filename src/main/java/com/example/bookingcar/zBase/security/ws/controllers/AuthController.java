package com.example.bookingcar.zBase.security.ws.controllers;

import com.example.bookingcar.zBase.security.service.facade.AuthService;
import com.example.bookingcar.zBase.security.ws.dto.JWTAuthResponse;
import com.example.bookingcar.zBase.security.ws.dto.LoginDto;
import com.example.bookingcar.zBase.security.ws.dto.RegisterDto;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public JWTAuthResponse login(@RequestBody LoginDto loginDto) {
        return authService.login(loginDto);
    }


    @PostMapping("/register")
    public String register(@RequestBody RegisterDto registerDto) {
        return authService.register(registerDto);
    }

    @PostMapping("/forgetPassword")
    public void forgetPassword(@RequestBody Map<String , String> request){
        String email = request.get("email");
        this.authService.forgetPassword(email);
    }

    @PostMapping("/resetPassword")
    public void resetPassword(@RequestBody Map<String , String> request){
        String token = request.get("token");
        String password = request.get("password");
        String confirmationPassword = request.get("confirmationPassword");
        this.authService.resetPassword(token, password, confirmationPassword);
    }
}
