package com.example.bookingcar;

import com.example.bookingcar.models.Owner;
import com.example.bookingcar.service.facade.OwnerService;
import com.example.bookingcar.zBase.security.bean.Role;
import com.example.bookingcar.zBase.security.dao.RoleDao;
import com.example.bookingcar.zBase.security.dao.UserDao;
import com.example.bookingcar.zBase.security.bean.enums.UserStatus;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class BookingCarApplication {

    private final RoleDao roleDao;

    public BookingCarApplication(RoleDao roleDao) {
        this.roleDao = roleDao;
    }
    public static void main(String[] args) {
        SpringApplication.run(BookingCarApplication.class, args);
    }

    @Bean
    ApplicationRunner init(UserDao userDao, RoleDao roleDao, OwnerService ownerService, PasswordEncoder passwordEncoder) {
        return args -> {
            createRoleIfNotExists("ROLE_OWNER");
            createRoleIfNotExists("ROLE_USER");

            userDao.findByEmail("owner1@gmail.com").ifPresentOrElse(user -> {
                // Already exists
            }, () -> {
                Owner owner = new Owner();
                owner.setFirstName("Owner1");
                owner.setLastName("Owner1");
                owner.setCompanyName("A1A");
                owner.setEmail("owner1@gmail.com");
                owner.setPhoneNumber("0626598741");
                owner.setPassword(passwordEncoder.encode("owner1")); // encode the password
                owner.setEnabled(true);
                owner.setStatus(UserStatus.Enabled);
                roleDao.findByName("ROLE_OWNER").ifPresent(role -> owner.getRoles().add(role));

                ownerService.save(owner); // This saves Owner (and thus User) directly
            });
        };
    }


    private void createRoleIfNotExists(String roleName) {
        if (roleDao.findByName(roleName).isEmpty()) {
            Role role = new Role(roleName);
            roleDao.save(role);
            System.out.println("Role " + roleName + " created successfully");
        }
    }
}
