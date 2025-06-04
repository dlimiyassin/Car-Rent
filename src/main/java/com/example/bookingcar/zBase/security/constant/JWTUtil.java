package com.example.bookingcar.zBase.security.constant;

public class JWTUtil {

    public static final long EXPIRE_ACCESS_TOKEN = 1000 * 60 * 60 * 24;
    public static final long EXPIRE_REFRESH_TOKEN = 1000 * 60 * 60 * 24 * 7;
    public static final String BEARER_PREFIX = "Bearer ";
    public static final String ISSUER = "springBootApp";
    public static final String SECRET = "myPrivateSecret";
    public static final String AUTH_HEADER = "Authorization";
}
