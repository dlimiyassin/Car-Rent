package com.example.bookingcar.zBase.security.service.impl;


import com.example.bookingcar.exception.GlobalException;
import com.example.bookingcar.exception.ResourceAlreadyExistsException;
import com.example.bookingcar.exception.ResourceNotFoundException;
import com.example.bookingcar.zBase.security.bean.Role;
import com.example.bookingcar.zBase.security.bean.User;
import com.example.bookingcar.zBase.security.bean.enums.UserStatus;
import com.example.bookingcar.zBase.security.dao.UserDao;
import com.example.bookingcar.zBase.security.service.facade.RoleService;
import com.example.bookingcar.zBase.security.service.facade.UserService;
import com.example.bookingcar.zBase.util.CollectionUtil;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class UserServiceImpl implements UserService {

    private final UserDao userDao;

    private final RoleService roleService;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserDao userDao, RoleService roleService, PasswordEncoder passwordEncoder) {
        this.userDao = userDao;
        this.roleService = roleService;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public List<User> findUsersByRoles(Set<Role> roles) {
        Set<Role> roleSet = new HashSet<>();
        for (Role role : roles) {
            Optional<Role> userRole = Optional.ofNullable(roleService.findByName(role.getName()));
            userRole.ifPresent(roleSet::add);
        }
        return userDao.findUsersByRoles(roleSet);
    }

    @Override
    public List<User> findUsersByRoleName(String roleName) {
        Role foundedRole = roleService.findByName(roleName);
        return findUsersByRoles(Set.of(foundedRole));
    }

    @Override
    public User loadUserByEmail(String email) {
        return userDao.findByEmail(email).orElse(null);
    }

    @Override
    public User createUser(String email, String password) {
        String encodedPassword = passwordEncoder.encode(password);
        return userDao.save(new User(email, encodedPassword));
    }

    @Override
    public User save(User user) {
        findByEmail(user.getEmail());
        prepareSave(user);
        return userDao.save(user);
    }

    private void prepareSave(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setStatus(UserStatus.Enabled);
        Set<Role> roles = new HashSet<>();
        if (CollectionUtil.isNotEmpty(user.getRoles())) {
            for (Role role : user.getRoles()) {
                Role foundedRole = roleService.findByName(role.getName());
                roles.add(foundedRole);
            }
            user.setRoles(roles);
        }
    }



    @Override
    public User update(User user) {
        User foundedUser = findById(user.getId());
        user.setPassword(foundedUser.getPassword());
        UserStatus.fromValue(user.getStatus().getStatus());
        if (user.getStatus() == UserStatus.Enabled) {
            user.setEnabled(true);
        } else if (user.getStatus() == UserStatus.Disabled || user.getStatus() == UserStatus.Pending) {
            user.setEnabled(false);
        }
        return userDao.save(user);
    }

    @Override
    public void delete(Long id) {
        findById(id);
        userDao.deleteById(id);
    }

    @Override
    public User findById(Long id) {
        return userDao.findById(id).orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
    }

    @Override
    public List<User> findAll() {
        return userDao.findAll();
    }

    private void findByEmail(String email) {
        userDao.findByEmail(email).ifPresent(user -> {
            throw new ResourceAlreadyExistsException("User", "email", email);
        });
    }

    @Override
    public void assignRoleToUser(String email, String roleName) {
        User user = loadUserByEmail(email);
        Role role = roleService.findByName(roleName);
        user.getRoles().add(role);
    }

    @Override
    public User updatePassword(String email, String newPassword) {
        User user = userDao.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "Email", email));
        user.setPassword(passwordEncoder.encode(newPassword));
        return userDao.save(user);
    }

    @Override
    public User updatePasswordBasedOnCurrentPassword(String email, String currentPassword, String newPassword) {
        User foundedUser = userDao.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User", "Email", email));
        if (passwordEncoder.matches(currentPassword, foundedUser.getPassword())) {
            foundedUser.setPassword(passwordEncoder.encode(newPassword));
            return userDao.save(foundedUser);
        } else {
            throw new GlobalException(HttpStatus.CONFLICT, "Current password is incorrect");
        }
    }

    @Override
    public User updateUserStatus(Long userId, UserStatus userStatus) {
        User foundedUser = findById(userId);
        UserStatus.fromValue(userStatus.getStatus());
        foundedUser.setStatus(userStatus);
        foundedUser.setEnabled(userStatus == UserStatus.Enabled);
        return userDao.save(foundedUser);
    }

    @Override
    public boolean existsByEmail(String email) {
        return userDao.existsByEmail(email);
    }

}
