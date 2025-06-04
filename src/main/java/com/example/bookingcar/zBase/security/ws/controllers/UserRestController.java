package com.example.bookingcar.zBase.security.ws.controllers;

import com.example.bookingcar.zBase.security.ws.dto.JWTAuthResponse;
import com.auth0.jwt.JWT;
import com.auth0.jwt.JWTVerifier;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.example.bookingcar.zBase.security.bean.Role;
import com.example.bookingcar.zBase.security.bean.User;
import com.example.bookingcar.zBase.security.service.facade.UserService;
import com.example.bookingcar.zBase.security.utils.JWTHelper;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.stream.Collectors;

import static com.example.bookingcar.zBase.security.constant.JWTUtil.SECRET;


@RestController
@RequestMapping("/api")
public class UserRestController {

    private final UserService userService;

    private final JWTHelper jwtHelper;

    public UserRestController(UserService userService, JWTHelper jwtHelper) {
        this.userService = userService;
        this.jwtHelper = jwtHelper;
    }

    @GetMapping("/users")
    @PreAuthorize("hasAuthority('ADMIN')")
    public boolean checkIfEmailExists(@RequestParam(name = "email", defaultValue = "") String email) {
        return userService.loadUserByEmail(email) != null;
    }

    @PostMapping("/refresh-token")
    public void generateNewAccessToken(@RequestBody JWTAuthResponse tokenRequest, HttpServletResponse response) throws IOException {
        String jwtRefreshToken = tokenRequest.getRefreshToken();
        if (jwtRefreshToken != null) {
            try {
                Algorithm algorithm = Algorithm.HMAC256(SECRET);
                JWTVerifier jwtVerifier = JWT.require(algorithm).build();
                DecodedJWT decodedJWT = jwtVerifier.verify(jwtRefreshToken);
                String email = decodedJWT.getSubject();
                User user = userService.loadUserByEmail(email);
                String jwtAccessToken = jwtHelper.generateAccessToken(user.getEmail(), user.getRoles().stream().map(Role::getName).collect(Collectors.toList()));

                response.setContentType("application/json");
                new ObjectMapper().writeValue(response.getOutputStream(), jwtHelper.getTokensMap(jwtAccessToken, jwtRefreshToken));
            } catch (JWTVerificationException e) {
                throw new RuntimeException("Invalid refresh token", e); // Handle invalid token
            }
        } else {
            throw new RuntimeException("Refresh token required");
        }
    }

}
