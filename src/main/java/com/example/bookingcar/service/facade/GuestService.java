package com.example.bookingcar.service.facade;

import com.example.bookingcar.models.Guest;
import com.example.bookingcar.ws.dto.GuestDto;
import com.example.bookingcar.zBase.service.IService;
import org.springframework.data.domain.Page;

public interface GuestService extends IService<Guest, GuestDto, Long> {
    Page<Guest> findAll(int page, int size);
}
