package com.example.bookingcar.models;

import com.example.bookingcar.zBase.security.bean.User;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
@Getter
@Setter
@Entity
public class Owner extends User {

    private String companyName;

    @OneToMany(mappedBy = "owner")
    private List<Vehicle> vehicles;

    public Owner() {}

    public Owner(String email, String password) {
        super(email, password);
    }
}
