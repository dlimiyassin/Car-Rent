package com.example.bookingcar.ws.transformer;

import com.example.bookingcar.ws.dto.OwnerDto;
import com.example.bookingcar.ws.dto.VehicleDto;
import com.example.bookingcar.models.Owner;
import com.example.bookingcar.models.Vehicle;
import com.example.bookingcar.zBase.transformer.AbstractTransformer;
import lombok.Setter;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.stream.Collectors;

@Setter
@Component
public class OwnerTransformer extends AbstractTransformer<Owner, OwnerDto> {

    private final VehicleTransformer vehicleTransformer;

    public OwnerTransformer(VehicleTransformer vehicleTransformer) {
        this.vehicleTransformer = vehicleTransformer;
    }

    @Override
    public Owner toEntity(OwnerDto dto) {
        if (dto == null) {
            return null;
        }
        Owner entity = new Owner();
        entity.setId(dto.id());
        entity.setFirstName(dto.firstName());
        entity.setLastName(dto.lastName());
        entity.setEmail(dto.email());
        entity.setPhoneNumber(dto.phoneNumber());
        entity.setCompanyName(dto.companyName());

        if (dto.vehicles() != null && !dto.vehicles().isEmpty()) {
            List<Vehicle> vehicles = dto.vehicles().stream()
                    .map(vehicleTransformer::toEntity)
                    .collect(Collectors.toList());
            entity.setVehicles(vehicles);
        }

        return entity;
    }

    @Override
    public OwnerDto toDto(Owner entity) {
        if (entity == null) {
            return null;
        }

        List<VehicleDto> vehicleDtos = entity.getVehicles().stream()
                .map(vehicleTransformer::toDto)
                .toList();

        return new OwnerDto(
                entity.getId(),
                entity.getFirstName(),
                entity.getLastName(),
                entity.getEmail(),
                entity.getPhoneNumber(),
                entity.getCompanyName(),
                vehicleDtos
        );
    }
}
