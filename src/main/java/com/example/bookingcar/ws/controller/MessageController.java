package com.example.bookingcar.ws.controller;

import com.example.bookingcar.ws.dto.MessageDto;
import com.example.bookingcar.models.Message;
import com.example.bookingcar.service.facade.MessageService;
import com.example.bookingcar.ws.transformer.MessageTransformer;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;
    private final MessageTransformer transformer;

    @GetMapping("")
    public ResponseEntity<List<MessageDto>> getAllMessages() {
        List<Message> messages = messageService.findAll();
        List<MessageDto> messageDtos = messages.stream()
                .map(transformer::toDto)
                .toList();
        return ResponseEntity.ok(messageDtos); // 200 OK
    }

    @GetMapping("/paged")
    public ResponseEntity<Page<Message>> getAllMessagesPaged(@RequestParam(defaultValue = "0") int page,
                                                             @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(messageService.findAll(page, size)); // 200 OK
    }

    @GetMapping("/{id}")
    public ResponseEntity<MessageDto> getMessageById(@PathVariable Long id) {
        Message message = messageService.findById(id);
        return ResponseEntity.ok(transformer.toDto(message)); // 200 OK
    }

    @PostMapping
    public ResponseEntity<MessageDto> createMessage(@RequestBody MessageDto messageDto) {
        Message savedMessage = messageService.save(transformer.toEntity(messageDto));
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(transformer.toDto(savedMessage)); // 201 Created
    }

    @PutMapping
    public ResponseEntity<MessageDto> updateMessage(@RequestBody MessageDto messageDto) {
        Message updatedMessage = messageService.update(transformer.toEntity(messageDto));
        return ResponseEntity.ok(transformer.toDto(updatedMessage)); // 200 OK
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMessage(@PathVariable Long id) {
        Message message = messageService.findById(id);
        messageService.delete(message);
        return ResponseEntity.noContent().build(); // 204 No Content
    }

    @PostMapping("/export/pdf")
    public void exportPdf(@RequestBody List<MessageDto> messageDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        messageService.exportToPdf(response, messageDtos, fields);
    }

    @PostMapping("/export/excel")
    public void exportExcel(@RequestBody List<MessageDto> messageDtos,
                            @RequestParam List<String> fields,
                            HttpServletResponse response) {
        messageService.exportToExcel(response, messageDtos, fields);
    }

    @PostMapping("/export/csv")
    public void exportCsv(@RequestBody List<MessageDto> messageDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        messageService.exportToCsv(response, messageDtos, fields);
    }
}
