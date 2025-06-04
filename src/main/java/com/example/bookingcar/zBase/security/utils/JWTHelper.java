package com.example.bookingcar.zBase.security.utils;

import com.example.bookingcar.zBase.security.bean.User;
import com.example.bookingcar.zBase.security.dao.UserDao;
import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import org.springframework.stereotype.Component;

import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.example.bookingcar.zBase.security.constant.JWTUtil.*;


@Component
public class JWTHelper {

    private final UserDao userDao;

    Algorithm algorithm = Algorithm.HMAC256(SECRET);

    public JWTHelper(UserDao userDao) {
        this.userDao = userDao;
    }

    public String generateAccessToken(String email,List<String> roles) {
        User userdata = userDao.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        String firstName = userdata.getFirstName();
        String lastName = userdata.getLastName();
        return JWT.create()
                .withSubject(email)
                .withClaim("firstName",firstName)
                .withClaim("lastName",lastName)
                .withExpiresAt(new Date(System.currentTimeMillis() + EXPIRE_ACCESS_TOKEN))
                .withIssuer(ISSUER)
                .withClaim("roles", roles)
                .sign(algorithm);
    }

    public String generateRefreshToken(String email) {
        return JWT.create()
                .withSubject(email)
                .withExpiresAt(new Date(System.currentTimeMillis() + EXPIRE_REFRESH_TOKEN))
                .withIssuer(ISSUER)
                .sign(algorithm);
    }

    public String extractTokenFromHeaderIfExists(String authorizationHeader) {
        if (authorizationHeader != null && authorizationHeader.startsWith(BEARER_PREFIX)) {
            return authorizationHeader.substring(BEARER_PREFIX.length());
        }
        return null;
    }

    public Map<String, String> getTokensMap(String jwtAccessToken, String jwtRefreshToken) {
        Map<String, String> idTokens = new HashMap<>();
        idTokens.put("accessToken", jwtAccessToken);
        idTokens.put("refreshToken", jwtRefreshToken);
        return idTokens;
    }
}
