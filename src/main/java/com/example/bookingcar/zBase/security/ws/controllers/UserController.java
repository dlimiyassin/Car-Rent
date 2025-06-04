package com.example.bookingcar.zBase.security.ws.controllers;

import com.example.bookingcar.zBase.security.bean.User;
import com.example.bookingcar.zBase.security.bean.enums.UserStatus;
import com.example.bookingcar.zBase.security.service.facade.UserService;
import com.example.bookingcar.zBase.security.ws.dto.UserDto;
import com.example.bookingcar.zBase.security.ws.transformer.UserTransformer;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final UserTransformer userTransformer;

    public UserController(UserService userService, UserTransformer userTransformer) {
        this.userService = userService;
        this.userTransformer = userTransformer;
    }

    @GetMapping("/")
    public ResponseEntity<List<UserDto>> findAll() {
        List<UserDto> userDtos = userTransformer.toDto(userService.findAll());
        return ResponseEntity.ok(userDtos);
    }


    @PostMapping("/")
    public ResponseEntity<UserDto> save(@RequestBody UserDto userDto) {
        User user = userTransformer.toEntity(userDto);
        user = userService.save(user);
        return new ResponseEntity<>(userTransformer.toDto(user), HttpStatus.CREATED);
    }

    @PutMapping("/")
    public ResponseEntity<UserDto> update(@RequestBody UserDto userDto) {
        User user = userTransformer.toEntity(userDto);
        user = userService.update(user);
        return new ResponseEntity<>(userTransformer.toDto(user), HttpStatus.OK);
    }

    @PatchMapping("/update-password/email/{email}/new-password/{newPassword}")
    public ResponseEntity<UserDto> updatePassword(@PathVariable String email, @PathVariable String newPassword) {
        User user = userService.updatePassword(email, newPassword);
        return new ResponseEntity<>(userTransformer.toDto(user), HttpStatus.ACCEPTED);
    }

    @PatchMapping("/update-password/email/{email}/current-password/{currentPassword}/new-password/{newPassword}")
    public ResponseEntity<UserDto> updatePasswordBasedOnCurrentPassword(@PathVariable String email, @PathVariable String currentPassword, @PathVariable String newPassword) {
        User user = userService.updatePasswordBasedOnCurrentPassword(email, currentPassword, newPassword);
        return new ResponseEntity<>(userTransformer.toDto(user), HttpStatus.ACCEPTED);
    }

    @DeleteMapping("/id/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        userService.delete(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }


    @GetMapping("/id/{id}")
    public ResponseEntity<UserDto> findById(@PathVariable Long id) {
        UserDto userDto = userTransformer.toDto(userService.findById(id));
        return ResponseEntity.ok(userDto);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<UserDto> findByEmail(@PathVariable String email) {
        User user = userService.loadUserByEmail(email);
        return ResponseEntity.ok(userTransformer.toDto(user));
    }

    @GetMapping("/find-by-role/roleName/{roleName}")
    public ResponseEntity<List<UserDto>> findUsersByRoleName(@PathVariable String roleName) {
        List<User> users = userService.findUsersByRoleName(roleName);
        return ResponseEntity.ok(userTransformer.toDto(users));
    }

    @PatchMapping("/change-status/userId/{userId}/userStatus/{userStatus}")
    public ResponseEntity<UserDto> updateUserStatus(@PathVariable Long userId, @PathVariable UserStatus userStatus) {
        return ResponseEntity.ok(userTransformer.toDto(userService.updateUserStatus(userId, userStatus)));
    }
}
