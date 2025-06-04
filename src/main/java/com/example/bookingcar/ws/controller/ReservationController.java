package com.example.bookingcar.ws.controller;

import com.example.bookingcar.models.Reservation;
import com.example.bookingcar.service.facade.ReservationService;
import com.example.bookingcar.ws.dto.ReservationDto;
import com.example.bookingcar.ws.dto.ReservedDateRangeDto;
import com.example.bookingcar.ws.transformer.ReservationTransformer;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reservations")
@RequiredArgsConstructor
public class ReservationController {

    private final ReservationService reservationService;
    private final ReservationTransformer transformer;

    @GetMapping("")
    public ResponseEntity<List<ReservationDto>> getAllReservations() {
        List<ReservationDto> reservationDtos = reservationService.findAll().stream()
                .map(transformer::toDto)
                .toList();
        return ResponseEntity.ok(reservationDtos); // 200 OK
    }

    @GetMapping("/paged")
    public ResponseEntity<Page<Reservation>> getAllReservationsPaged(@RequestParam(defaultValue = "0") int page,
                                                                     @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(reservationService.findAll(page, size)); // 200 OK
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReservationDto> getReservationById(@PathVariable Long id) {
        Reservation reservation = reservationService.findById(id);
        return ResponseEntity.ok(transformer.toDto(reservation)); // 200 OK
    }

    @PostMapping
    public ResponseEntity<ReservationDto> createReservation(@RequestBody ReservationDto reservationDto) {
        Reservation savedReservation = reservationService.save(transformer.toEntity(reservationDto));
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(transformer.toDto(savedReservation)); // 201 Created
    }

    @PutMapping
    public ResponseEntity<ReservationDto> updateReservation(@RequestBody ReservationDto reservationDto) {
        Reservation updatedReservation = reservationService.update(transformer.toEntity(reservationDto));
        return ResponseEntity.ok(transformer.toDto(updatedReservation)); // 200 OK
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReservation(@PathVariable Long id) {
        Reservation reservation = reservationService.findById(id);
        reservationService.delete(reservation);
        return ResponseEntity.noContent().build(); // 204 No Content
    }

    @PostMapping("/export/pdf")
    public void exportPdf(@RequestBody List<ReservationDto> reservationDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        reservationService.exportToPdf(response, reservationDtos, fields);
    }

    @PostMapping("/export/excel")
    public void exportExcel(@RequestBody List<ReservationDto> reservationDtos,
                            @RequestParam List<String> fields,
                            HttpServletResponse response) {
        reservationService.exportToExcel(response, reservationDtos, fields);
    }

    @PostMapping("/export/csv")
    public void exportCsv(@RequestBody List<ReservationDto> reservationDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        reservationService.exportToCsv(response, reservationDtos, fields);
    }

    @GetMapping("/vehicle/{vehicleId}/reserved-dates")
    public ResponseEntity<List<ReservedDateRangeDto>> getReservedDateRanges(@PathVariable Long vehicleId) {
        List<ReservedDateRangeDto> reservedDateRanges = reservationService.getReservedDateRanges(vehicleId);
        return ResponseEntity.ok(reservedDateRanges); // 200 OK
    }
}
