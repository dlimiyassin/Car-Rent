package com.example.bookingcar.ws.controller;

import com.example.bookingcar.ws.dto.GuestDto;
import com.example.bookingcar.models.Guest;
import com.example.bookingcar.service.facade.GuestService;
import com.example.bookingcar.ws.transformer.GuestTransformer;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/guests")
@RequiredArgsConstructor
public class GuestController {

    private final GuestService guestService;
    private final GuestTransformer transformer;

    @GetMapping("")
    public ResponseEntity<List<GuestDto>> getAllGuests() {
        List<Guest> guests = guestService.findAll();
        List<GuestDto> guestDtos = guests.stream()
                .map(transformer::toDto)
                .toList();
        return ResponseEntity.ok(guestDtos);
    }

    @GetMapping("/paged")
    public ResponseEntity<Page<Guest>> getAllGuestsPaged(@RequestParam(defaultValue = "0") int page,
                                                         @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(guestService.findAll(page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<GuestDto> getGuestById(@PathVariable Long id) {
        Guest guest = guestService.findById(id);
        return ResponseEntity.ok(transformer.toDto(guest));
    }

    @PostMapping
    public ResponseEntity<GuestDto> createGuest(@RequestBody GuestDto guestDto) {
        Guest savedGuest = guestService.save(transformer.toEntity(guestDto));
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(transformer.toDto(savedGuest)); // 201 Created
    }

    @PutMapping
    public ResponseEntity<GuestDto> updateGuest(@RequestBody GuestDto guestDto) {
        Guest updatedGuest = guestService.update(transformer.toEntity(guestDto));
        return ResponseEntity.ok(transformer.toDto(updatedGuest));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGuest(@PathVariable Long id) {
        Guest guest = guestService.findById(id);
        guestService.delete(guest);
        return ResponseEntity.noContent().build(); // 204 No Content
    }


    @PostMapping("/export/pdf")
    public void exportPdf(@RequestBody List<GuestDto> guestDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        guestService.exportToPdf(response, guestDtos, fields);
    }

    @PostMapping("/export/excel")
    public void exportExcel(@RequestBody List<GuestDto> guestDtos,
                            @RequestParam List<String> fields,
                            HttpServletResponse response) {
        guestService.exportToExcel(response, guestDtos, fields);
    }

    @PostMapping("/export/csv")
    public void exportCsv(@RequestBody List<GuestDto> guestDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        guestService.exportToCsv(response, guestDtos, fields);
    }
}
