package com.example.bookingcar.ws.controller;

import com.example.bookingcar.models.Owner;
import com.example.bookingcar.service.facade.OwnerService;
import com.example.bookingcar.ws.dto.OwnerDto;
import com.example.bookingcar.ws.transformer.OwnerTransformer;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/owners")
@RequiredArgsConstructor
public class OwnerController {

    private final OwnerService ownerService;
    private final OwnerTransformer transformer;

    @GetMapping("")
    public ResponseEntity<List<OwnerDto>> getAllOwners() {
        List<Owner> owners = ownerService.findAll();
        List<OwnerDto> ownerDtos = owners.stream()
                .map(transformer::toDto)
                .toList();
        return ResponseEntity.ok(ownerDtos); // 200 OK
    }

    @GetMapping("/{id}")
    public ResponseEntity<OwnerDto> getOwnerById(@PathVariable Long id) {
        Owner owner = ownerService.findById(id);
        return ResponseEntity.ok(transformer.toDto(owner)); // 200 OK
    }

    @PostMapping
    public ResponseEntity<OwnerDto> createOwner(@RequestBody OwnerDto ownerDto) {
        Owner savedOwner = ownerService.save(transformer.toEntity(ownerDto));
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(transformer.toDto(savedOwner)); // 201 Created
    }

    @PutMapping
    public ResponseEntity<OwnerDto> updateOwner(@RequestBody OwnerDto ownerDto) {
        Owner updatedOwner = ownerService.update(transformer.toEntity(ownerDto));
        return ResponseEntity.ok(transformer.toDto(updatedOwner)); // 200 OK
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOwner(@PathVariable Long id) {
        Owner owner = ownerService.findById(id);
        ownerService.delete(owner);
        return ResponseEntity.noContent().build(); // 204 No Content
    }

    @PostMapping("/export/pdf")
    public void exportPdf(@RequestBody List<OwnerDto> ownerDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        ownerService.exportToPdf(response, ownerDtos, fields);
    }

    @PostMapping("/export/excel")
    public void exportExcel(@RequestBody List<OwnerDto> ownerDtos,
                            @RequestParam List<String> fields,
                            HttpServletResponse response) {
        ownerService.exportToExcel(response, ownerDtos, fields);
    }

    @PostMapping("/export/csv")
    public void exportCsv(@RequestBody List<OwnerDto> ownerDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        ownerService.exportToCsv(response, ownerDtos, fields);
    }
}
