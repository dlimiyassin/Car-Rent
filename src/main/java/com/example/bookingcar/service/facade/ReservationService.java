package com.example.bookingcar.service.facade;

import com.example.bookingcar.models.Reservation;
import com.example.bookingcar.ws.dto.ReservationDto;
import com.example.bookingcar.ws.dto.ReservedDateRangeDto;
import com.example.bookingcar.zBase.service.IService;
import org.springframework.data.domain.Page;

import java.util.List;

public interface ReservationService extends IService<Reservation, ReservationDto, Long> {

    Page<Reservation> findAll(int page, int size);

    List<ReservedDateRangeDto> getReservedDateRanges(Long vehicleId);
}
