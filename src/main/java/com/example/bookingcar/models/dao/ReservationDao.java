package com.example.bookingcar.models.dao;
import com.example.bookingcar.models.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReservationDao extends JpaRepository<Reservation, Long> {
    List<Reservation> findByVehicleIdAndEndDateAfter(Long vehicleId, LocalDate date);
    Page<Reservation> findAll(Pageable pageable);
}
