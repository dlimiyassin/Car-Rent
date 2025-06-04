package com.example.bookingcar.service.facade;

import com.example.bookingcar.models.Message;
import com.example.bookingcar.ws.dto.MessageDto;
import com.example.bookingcar.zBase.service.IService;
import org.springframework.data.domain.Page;

public interface MessageService extends IService<Message, MessageDto, Long> {
    Page<Message> findAll(int page, int size);
}
