package com.example.bookingcar.ws.controller;

import com.example.bookingcar.models.Vehicle;
import com.example.bookingcar.service.facade.VehicleService;
import com.example.bookingcar.ws.dto.VehicleDto;
import com.example.bookingcar.ws.transformer.VehicleTransformer;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
@RequiredArgsConstructor
public class VehicleController {

    private final VehicleService vehicleService;
    private final VehicleTransformer transformer;

    @GetMapping("")
    public ResponseEntity<List<VehicleDto>> getAllVehicles() {
        List<Vehicle> vehicles = vehicleService.findAll();
        List<VehicleDto> vehicleDtos = vehicles.stream()
                .map(transformer::toDto)
                .toList();
        return ResponseEntity.ok(vehicleDtos); // 200 OK
    }

    @GetMapping("/{id}")
    public ResponseEntity<VehicleDto> getVehicleById(@PathVariable Long id) {
        Vehicle vehicle = vehicleService.findById(id);
        return ResponseEntity.ok(transformer.toDto(vehicle)); // 200 OK
    }

    @PostMapping
    public ResponseEntity<VehicleDto> createVehicle(@RequestBody VehicleDto vehicleDto) {
        Vehicle savedVehicle = vehicleService.save(transformer.toEntity(vehicleDto));
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(transformer.toDto(savedVehicle)); // 201 Created
    }

    @PutMapping
    public ResponseEntity<VehicleDto> updateVehicle(@RequestBody VehicleDto vehicleDto) {
        Vehicle updatedVehicle = vehicleService.update(transformer.toEntity(vehicleDto));
        return ResponseEntity.ok(transformer.toDto(updatedVehicle)); // 200 OK
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVehicle(@PathVariable Long id) {
        Vehicle vehicle = vehicleService.findById(id);
        vehicleService.delete(vehicle);
        return ResponseEntity.noContent().build(); // 204 No Content
    }

    @PostMapping("/export/pdf")
    public void exportPdf(@RequestBody List<VehicleDto> vehicleDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        vehicleService.exportToPdf(response, vehicleDtos, fields);
    }

    @PostMapping("/export/excel")
    public void exportExcel(@RequestBody List<VehicleDto> vehicleDtos,
                            @RequestParam List<String> fields,
                            HttpServletResponse response) {
        vehicleService.exportToExcel(response, vehicleDtos, fields);
    }

    @PostMapping("/export/csv")
    public void exportCsv(@RequestBody List<VehicleDto> vehicleDtos,
                          @RequestParam List<String> fields,
                          HttpServletResponse response) {
        vehicleService.exportToCsv(response, vehicleDtos, fields);
    }
}
