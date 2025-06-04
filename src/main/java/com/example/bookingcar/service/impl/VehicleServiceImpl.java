package com.example.bookingcar.service.impl;

import com.example.bookingcar.exception.ResourceNotFoundException;
import com.example.bookingcar.models.Vehicle;
import com.example.bookingcar.models.dao.VehicleDao;
import com.example.bookingcar.service.facade.VehicleService;
import com.example.bookingcar.ws.dto.VehicleDto;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class VehicleServiceImpl implements VehicleService {

    private final VehicleDao vehicleDao;

    @Override
    public List<Vehicle> findAll() {
        return vehicleDao.findAll();
    }

    @Override
    public Vehicle findById(Long id) {
        return vehicleDao.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", id));
    }

    @Override
    @Transactional
    public Vehicle save(Vehicle vehicle) {
        if (vehicle == null) {
            throw new IllegalArgumentException("Vehicle cannot be null");
        }
        // Example: Check for existing vehicle by license plate
        // if (vehicle.getLicensePlate() != null && vehicleDao.existsByLicensePlate(vehicle.getLicensePlate())) {
        //    throw new ResourceAlreadyExistsException("Vehicle", "licensePlate", vehicle.getLicensePlate());
        //}
        return vehicleDao.save(vehicle);
    }

    @Override
    @Transactional
    public Vehicle update(Vehicle updatedVehicle) {
        findById(updatedVehicle.getId());
        return vehicleDao.save(updatedVehicle);
    }

    @Override
    @Transactional
    public void delete(Vehicle vehicle) {
        if (vehicle == null || vehicle.getId() == null) {
            throw new IllegalArgumentException("Vehicle or Vehicle ID cannot be null");
        }

        Vehicle existing = findById(vehicle.getId());
        vehicleDao.delete(existing);
    }

    @Override
    public void exportToPdf(HttpServletResponse response, List<VehicleDto> dtos, List<String> fieldsShow) {
        log.info("Exporting vehicles to PDF...");
        // Implementation to be added
    }

    @Override
    public void exportToExcel(HttpServletResponse response, List<VehicleDto> dtos, List<String> fieldsShow) {
        log.info("Exporting vehicles to Excel...");
        // Implementation to be added
    }

    @Override
    public void exportToCsv(HttpServletResponse response, List<VehicleDto> dtos, List<String> fieldsShow) {
        log.info("Exporting vehicles to CSV...");
        // Implementation to be added
    }
}
