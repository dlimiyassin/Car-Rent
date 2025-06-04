package com.example.bookingcar.zBase.security.dao;


import com.example.bookingcar.zBase.security.bean.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleDao extends JpaRepository<Role, String> {

    Optional<Role> findByName(String name);
}
