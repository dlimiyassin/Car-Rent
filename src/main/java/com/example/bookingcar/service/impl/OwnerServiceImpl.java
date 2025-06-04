package com.example.bookingcar.service.impl;


import com.example.bookingcar.models.Owner;
import com.example.bookingcar.models.dao.OwnerDao;
import com.example.bookingcar.service.facade.OwnerService;
import com.example.bookingcar.ws.dto.OwnerDto;
import com.example.bookingcar.zBase.security.bean.User;
import com.example.bookingcar.zBase.security.dao.UserDao;
import com.example.bookingcar.zBase.security.service.facade.UserService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;
import com.example.bookingcar.exception.ResourceAlreadyExistsException;
import com.example.bookingcar.exception.ResourceNotFoundException;

@Slf4j
@Service
@RequiredArgsConstructor
public class OwnerServiceImpl implements OwnerService {

    private final OwnerDao ownerDao;
    private final UserDao userDao;
    private final UserService userService;

    @Override
    public List<Owner> findAll() {
        return ownerDao.findAll();
    }

    @Override
    public Owner findById(Long id) {
        return ownerDao.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Owner", "id", id));
    }

    @Override
    @Transactional
    public Owner save(Owner owner) {
        if (owner == null) {
            throw new IllegalArgumentException("Owner cannot be null");
        }

        if (userService.existsByEmail(owner.getEmail())) {
            throw new ResourceAlreadyExistsException("User", "email", owner.getEmail());
        }

        return ownerDao.save(owner); // JPA handles the inheritance
    }


    @Override
    @Transactional
    public Owner update(Owner updatedOwner) {
        findById(updatedOwner.getId());
        checkEmailConflict(updatedOwner); // Check if new email is already used by another user
        return ownerDao.save(updatedOwner);
    }

    private void checkEmailConflict(Owner owner) {
        Optional<User> existing = userDao.findByEmail(owner.getEmail());
        if (existing.isPresent() && !existing.get().getId().equals(owner.getId())) {
            throw new ResourceAlreadyExistsException("User", "email", owner.getEmail());
        }
    }


    @Override
    @Transactional
    public void delete(Owner owner) {
        if (owner == null || owner.getId() == null) {
            throw new IllegalArgumentException("Owner or Owner ID cannot be null");
        }

        Owner existing = findById(owner.getId());
        ownerDao.delete(existing);
    }

    @Override
    public void exportToPdf(HttpServletResponse response, List<OwnerDto> dtos, List<String> fieldsShow) {
        log.info("Exporting owners to PDF...");
        // Implementation to be added
    }

    @Override
    public void exportToExcel(HttpServletResponse response, List<OwnerDto> dtos, List<String> fieldsShow) {
        log.info("Exporting owners to Excel...");
        // Implementation to be added
    }

    @Override
    public void exportToCsv(HttpServletResponse response, List<OwnerDto> dtos, List<String> fieldsShow) {
        log.info("Exporting owners to CSV...");
        // Implementation to be added
    }
}
