package com.example.bookingcar.zBase.security.service.facade;


import com.example.bookingcar.zBase.security.bean.Role;
import com.example.bookingcar.zBase.security.bean.User;
import com.example.bookingcar.zBase.security.bean.enums.UserStatus;

import java.util.List;
import java.util.Set;

public interface UserService {

    List<User> findUsersByRoles(Set<Role> roles);

    List<User> findUsersByRoleName(String roleName);

    User loadUserByEmail(String email);

    User createUser(String email, String password);

    User save(User user);

    User update(User user);

    void delete(Long id);

    User findById(Long id);

    List<User> findAll();

    void assignRoleToUser(String email, String roleName);

    User updatePassword(String email, String newPassword);

    User updatePasswordBasedOnCurrentPassword(String email, String currentPassword, String newPassword);

    User updateUserStatus(Long userId, UserStatus userStatus);


    boolean existsByEmail(String email);
}
