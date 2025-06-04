package com.example.bookingcar.service.impl;

import com.example.bookingcar.exception.ResourceNotFoundException;
import com.example.bookingcar.models.Reservation;
import com.example.bookingcar.models.dao.ReservationDao;
import com.example.bookingcar.service.facade.ReservationService;
import com.example.bookingcar.ws.dto.ReservationDto;
import com.example.bookingcar.ws.dto.ReservedDateRangeDto;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class ReservationServiceImpl implements ReservationService {

    private final ReservationDao reservationDao;

    @Override
    public Page<Reservation> findAll(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return reservationDao.findAll(pageable);
    }

    @Override
    public List<Reservation> findAll() {
        return reservationDao.findAll();
    }

    @Override
    public Reservation findById(Long id) {
        return reservationDao.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Reservation", "id", id));
    }

    @Override
    @Transactional
    public Reservation save(Reservation reservation) {
        if (reservation == null) {
            throw new IllegalArgumentException("Reservation cannot be null");
        }

        validateReservationDates(reservation);
        // !!!!!!!!  very important  !!!!!!!!!!!!!
        // before save check if this period is reserved in database
        // because may be two clients reserved in the same time
        // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
        return reservationDao.save(reservation);
    }

    @Override
    @Transactional
    public Reservation update(Reservation updatedReservation) {
        Reservation existing = findById(updatedReservation.getId());
        validateReservationDates(updatedReservation);
        // Optionally preserve immutable fields like guest/vehicle in update if needed
        // updatedReservation.setGuest(existing.getGuest());
        // updatedReservation.setVehicle(existing.getVehicle());
        return reservationDao.save(updatedReservation);
    }

    @Override
    @Transactional
    public void delete(Reservation reservation) {
        if (reservation == null || reservation.getId() == null) {
            throw new IllegalArgumentException("Reservation or Reservation ID cannot be null");
        }

        Reservation existing = findById(reservation.getId());
        reservationDao.delete(existing);
    }

    private void validateReservationDates(Reservation reservation) {
        if (reservation.getStartDate() == null || reservation.getEndDate() == null) {
            throw new IllegalArgumentException("Start and End dates are required.");
        }
        if (reservation.getStartDate().isAfter(reservation.getEndDate())) {
            throw new IllegalArgumentException("Start date must be before end date.");
        }
    }


    @Override
    public List<ReservedDateRangeDto> getReservedDateRanges(Long vehicleId) {
        List<Reservation> reservations = reservationDao.findByVehicleIdAndEndDateAfter(vehicleId, LocalDate.now());
        return reservations.stream()
                .map(reservation -> new ReservedDateRangeDto(reservation.getStartDate(), reservation.getEndDate()))
                .collect(Collectors.toList());
    }


    @Override
    public void exportToPdf(HttpServletResponse response, List<ReservationDto> dtos, List<String> fieldsShow) {
        log.info("Exporting reservations to PDF...");
        // Implementation to be added
    }

    @Override
    public void exportToExcel(HttpServletResponse response, List<ReservationDto> dtos, List<String> fieldsShow) {
        log.info("Exporting reservations to Excel...");
        // Implementation to be added
    }

    @Override
    public void exportToCsv(HttpServletResponse response, List<ReservationDto> dtos, List<String> fieldsShow) {
        log.info("Exporting reservations to CSV...");
        // Implementation to be added
    }
}
