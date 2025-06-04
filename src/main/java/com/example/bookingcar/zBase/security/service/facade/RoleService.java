package com.example.bookingcar.zBase.security.service.facade;


import com.example.bookingcar.zBase.security.bean.Role;

import java.util.List;

public interface RoleService {

    Role createRole(String roleName);

    Role findByName(String name);

    Role save(Role role);

    Role update(Role role);

    void delete(String id);

    Role findById(String id);

    List<Role> findAll();

    void existingRole(String roleName);

}
