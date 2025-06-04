package com.example.bookingcar.zBase.security.service.impl;

import com.example.bookingcar.exception.ResourceAlreadyExistsException;
import com.example.bookingcar.exception.ResourceNotFoundException;
import com.example.bookingcar.zBase.security.bean.Role;
import com.example.bookingcar.zBase.security.dao.RoleDao;
import com.example.bookingcar.zBase.security.service.facade.RoleService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoleServiceImpl implements RoleService {

    private final RoleDao roleDao;

    public RoleServiceImpl(RoleDao roleDao) {
        this.roleDao = roleDao;
    }

    @Override
    public Role createRole(String roleName) {
        return roleDao.save(new Role(roleName));
    }

    @Override
    public Role findByName(String name) {
        return roleDao.findByName(name).orElseThrow(() -> new ResourceNotFoundException("Role", "name", name));
    }

    @Override
    public Role save(Role role) {
        existingRole(role.getName());
        return roleDao.save(role);
    }

    @Override
    public Role update(Role role) {
        findByName(role.getName());
        return roleDao.save(role);
    }

    @Override
    public void delete(String id) {
        findById(id);
        roleDao.deleteById(id);
    }

    @Override
    public Role findById(String id) {
        return roleDao.findById(id).orElseThrow(() -> new ResourceNotFoundException("Role", "id", id));
    }

    @Override
    public List<Role> findAll() {
        return roleDao.findAll();
    }

    @Override
    public void existingRole(String roleName) {
        roleDao.findByName(roleName).ifPresent(role -> {
            throw new ResourceAlreadyExistsException("Role", "name", roleName);
        });
    }

}
