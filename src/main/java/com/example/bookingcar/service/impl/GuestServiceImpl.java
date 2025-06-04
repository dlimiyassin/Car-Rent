package com.example.bookingcar.service.impl;

import com.example.bookingcar.models.Guest;
import com.example.bookingcar.models.dao.GuestDao;
import com.example.bookingcar.service.facade.GuestService;
import com.example.bookingcar.ws.dto.GuestDto;
import com.example.bookingcar.exception.ResourceNotFoundException;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class GuestServiceImpl implements GuestService {

    private final GuestDao guestDao;

    @Override
    public Page<Guest> findAll(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return guestDao.findAll(pageable);
    }


    @Override
    public List<Guest> findAll() {
        return guestDao.findAll();
    }

    @Override
    public Guest findById(Long id) {
        return guestDao.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Guest", "id", id));
    }

    @Override
    @Transactional
    public Guest save(Guest guest) {
        if (guest == null) {
            throw new IllegalArgumentException("Guest cannot be null");
        }

        if (guestDao.existsByEmail(guest.getEmail())) {
            update(guest);
        }

        return guestDao.save(guest);
    }

    @Override
    @Transactional
    public Guest update(Guest updatedGuest) {
        findById(updatedGuest.getId()); // Ensure guest exists
        return guestDao.save(updatedGuest);
    }


    @Override
    @Transactional
    public void delete(Guest guest) {
        if (guest == null || guest.getId() == null) {
            throw new IllegalArgumentException("Guest or Guest ID cannot be null");
        }

        Guest existing = findById(guest.getId());
        guestDao.delete(existing);
    }

    @Override
    public void exportToPdf(HttpServletResponse response, List<GuestDto> dtos, List<String> fieldsShow) {
        log.info("Exporting guests to PDF...");
        // Implementation to be added
    }

    @Override
    public void exportToExcel(HttpServletResponse response, List<GuestDto> dtos, List<String> fieldsShow) {
        log.info("Exporting guests to Excel...");
        // Implementation to be added
    }

    @Override
    public void exportToCsv(HttpServletResponse response, List<GuestDto> dtos, List<String> fieldsShow) {
        log.info("Exporting guests to CSV...");
        // Implementation to be added
    }
}
