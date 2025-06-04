package com.example.bookingcar.service.impl;

import com.example.bookingcar.models.Message;
import com.example.bookingcar.models.dao.MessageDao;
import com.example.bookingcar.service.facade.MessageService;
import com.example.bookingcar.ws.dto.MessageDto;
import com.example.bookingcar.exception.ResourceNotFoundException;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class MessageServiceImpl implements MessageService {

    private final MessageDao messageDao;

    @Override
    public Page<Message> findAll(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return messageDao.findAll(pageable);
    }

    @Override
    public List<Message> findAll() {
        return messageDao.findAll();
    }

    @Override
    public Message findById(Long id) {
        return messageDao.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message", "id", id));
    }

    @Override
    @Transactional
    public Message save(Message message) {
        if (message == null) {
            throw new IllegalArgumentException("Message cannot be null");
        }
        return messageDao.save(message);
    }

    @Override
    @Transactional
    public Message update(Message updatedMessage) {
        findById(updatedMessage.getId()); // Ensure message exists
        return messageDao.save(updatedMessage);
    }


    @Override
    @Transactional
    public void delete(Message message) {
        if (message == null || message.getId() == null) {
            throw new IllegalArgumentException("Message or Message ID cannot be null");
        }

        Message existing = findById(message.getId());
        messageDao.delete(existing);
    }

    @Override
    public void exportToPdf(HttpServletResponse response, List<MessageDto> dtos, List<String> fieldsShow) {
        log.info("Exporting messages to PDF...");
        // Implementation to be added
    }

    @Override
    public void exportToExcel(HttpServletResponse response, List<MessageDto> dtos, List<String> fieldsShow) {
        log.info("Exporting messages to Excel...");
        // Implementation to be added
    }

    @Override
    public void exportToCsv(HttpServletResponse response, List<MessageDto> dtos, List<String> fieldsShow) {
        log.info("Exporting messages to CSV...");
        // Implementation to be added
    }
}
