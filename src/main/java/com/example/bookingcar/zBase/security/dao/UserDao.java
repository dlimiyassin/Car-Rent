package com.example.bookingcar.zBase.security.dao;

import com.example.bookingcar.zBase.security.bean.Role;
import com.example.bookingcar.zBase.security.bean.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.Set;

public interface UserDao extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByResetPasswordToken(String token);

    List<User> findUsersByRoles(Set<Role> roles);

    boolean existsByEmail(String email);
}
