package com.example.bookingcar.zBase.security.service.impl;

import com.example.bookingcar.exception.ResourceNotFoundException;
import com.example.bookingcar.service.facade.MailService;
import com.example.bookingcar.zBase.security.bean.Role;
import com.example.bookingcar.zBase.security.bean.User;
import com.example.bookingcar.zBase.security.dao.RoleDao;
import com.example.bookingcar.zBase.security.dao.UserDao;
import com.example.bookingcar.zBase.security.service.facade.AuthService;
import com.example.bookingcar.zBase.security.utils.JWTHelper;
import com.example.bookingcar.zBase.security.ws.dto.JWTAuthResponse;
import com.example.bookingcar.zBase.security.ws.dto.LoginDto;
import com.example.bookingcar.zBase.security.ws.dto.RegisterDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class AuthServiceImpl implements AuthService {



    @Value("${VPS.info.IP}")
    private String VPS_IP ;


    @Value("${resetPassword.link}")
    private String RESET_PASSWORD_LINK ;

    private final UserDao userDao;
    private final RoleDao roleDao;
    private final PasswordEncoder passwordEncoder;
    private final MailService mailService;
    private final AuthenticationManager authenticationManager;
    private final JWTHelper jwtHelper;

    public AuthServiceImpl(UserDao userDao, RoleDao roleDao, PasswordEncoder passwordEncoder, MailService mailService, AuthenticationManager authenticationManager, JWTHelper jwtHelper) {
        this.userDao = userDao;
        this.roleDao = roleDao;
        this.passwordEncoder = passwordEncoder;
        this.mailService = mailService;
        this.authenticationManager = authenticationManager;
        this.jwtHelper = jwtHelper;
    }

    @Override
    public JWTAuthResponse login(LoginDto loginDto) {
        UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(
                loginDto.getEmail(),
                loginDto.getPassword()
        );
        Authentication authenticate;
        try {
            authenticate = authenticationManager.authenticate(authenticationToken);
        } catch (DisabledException e) {
            throw new DisabledException("Your account is disabled. Please contact support.");
        } catch (AuthenticationException e) {
            throw new BadCredentialsException("Email or Password incorrect");
        }
        SecurityContextHolder.getContext().setAuthentication(authenticate);
        org.springframework.security.core.userdetails.User user = (org.springframework.security.core.userdetails.User) authenticate.getPrincipal();

        String jwtAccessToken = jwtHelper.generateAccessToken(
                user.getUsername(),
                user.getAuthorities()
                        .stream()
                        .map(GrantedAuthority::getAuthority)
                        .collect(Collectors.toList())
        );
        String jwtRefreshToken = jwtHelper.generateRefreshToken(user.getUsername());
        return new JWTAuthResponse(jwtAccessToken, jwtRefreshToken);
    }

    @Override
    public void forgetPassword(String email) {
        User user = this.userDao.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User doesn't exist with this email : " + email));
        String restPasswordToken = UUID.randomUUID().toString();
        LocalDateTime resetPasswordExpiredTime = LocalDateTime.now().plusHours(1);
        user.setResetPasswordToken(restPasswordToken);
        user.setResetPasswordTokenExpired(resetPasswordExpiredTime);

        this.userDao.save(user);
        String emailSubject = "create new password";
        String VPS_IP = this.VPS_IP;
        String createNewPasswordGreeting = "Hello " + user.getFirstName() + " " + user.getLastName();
        String createNewPasswordInformation = "Use this link below to rest your password .";
        String createNewPasswordLink = "Rest Password Link : " + this.RESET_PASSWORD_LINK + "?token=" + restPasswordToken;
        String createNewPasswordWarning = "This Link will be valid just for an hour , it is valid till : " +  resetPasswordExpiredTime;

        StringBuilder message = new StringBuilder();
        message.append(createNewPasswordGreeting).append("\n\n");
        message.append(createNewPasswordInformation).append("\n");
        message.append(createNewPasswordLink).append("\n\n");
        message.append(createNewPasswordWarning).append("\n");
        this.mailService.sendSimpleMail(email , emailSubject , message.toString() );

    }

    @Override
    public void resetPassword(String token, String password, String confirmationPassword) {
        User user = this.userDao.findByResetPasswordToken(token)
                .orElseThrow(() -> new IllegalArgumentException("invalid Token ."));

        LocalDateTime resetPasswordTokenExpired = user.getResetPasswordTokenExpired();

        if (resetPasswordTokenExpired.isBefore(LocalDateTime.now()))
            throw new IllegalArgumentException("Token has expired. Try to get a new token.");

        if(!password.equals(confirmationPassword))
            throw new IllegalArgumentException("confirmation password does not match password .");

        user.setPassword(this.passwordEncoder.encode(password));
        user.setResetPasswordToken(null);
        user.setResetPasswordTokenExpired(null);
        this.userDao.save(user);
    }

    @Override
    @Transactional
    public String register(RegisterDto registerDto) {

        if (userDao.findByEmail(registerDto.getEmail()).isEmpty()) {
            Set<Role> roles = new HashSet<>();
            Optional<Role> userRole = roleDao.findByName("ROLE_USER");
            userRole.ifPresent(roles::add);

            User user = new User();
            user.setEmail(registerDto.getEmail());
            user.setPassword(passwordEncoder.encode(registerDto.getPassword()));
            user.setFirstName(registerDto.getFirstName());
            user.setLastName(registerDto.getLastName());
            user.setPhoneNumber(registerDto.getPhone());
            user.setRoles(roles);
            userDao.save(user);

            return "User register successfully";
        }
        return "Email already used";
    }
}
