package com.example.bookingcar.ws.transformer;

import com.example.bookingcar.models.Reservation;
import com.example.bookingcar.ws.dto.ReservationDto;
import com.example.bookingcar.ws.dto.VehicleDto;
import com.example.bookingcar.models.Vehicle;
import com.example.bookingcar.zBase.transformer.AbstractTransformer;
import lombok.Setter;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Setter
@Component
public class VehicleTransformer extends AbstractTransformer<Vehicle, VehicleDto> {

    private final ReservationTransformer reservationTransformer;
    private final OwnerTransformer ownerTransformer;

    public VehicleTransformer(
            @Lazy ReservationTransformer reservationTransformer,
            @Lazy OwnerTransformer ownerTransformer
    ) {
            this.reservationTransformer = reservationTransformer;
            this.ownerTransformer = ownerTransformer;
    }

    @Override
    public Vehicle toEntity(VehicleDto dto) {
        if (dto == null) {
            return null;
        }
        Vehicle entity = new Vehicle();
        entity.setId(dto.id());
        entity.setBrand(dto.brand());
        entity.setModel(dto.model());
        entity.setType(dto.type());

        if (dto.owner() != null) {
            entity.setOwner(ownerTransformer.toEntity(dto.owner()));
        }

        if (dto.reservations() != null && !dto.reservations().isEmpty()) {
            List<Reservation> reservations = dto.reservations().stream()
                    .map(reservationTransformer::toEntity)
                    .collect(Collectors.toList());
            entity.setReservations(reservations);
        }

        return entity;
    }

    @Override
    public VehicleDto toDto(Vehicle entity) {
        if (entity == null) return null;

        List<ReservationDto> reservationDtos = entity.getReservations() != null
                ? entity.getReservations().stream()
                .map(reservationTransformer::toDto)
                .collect(Collectors.toList())
                : null;

        return new VehicleDto(
                entity.getId(),
                entity.getBrand(),
                entity.getModel(),
                entity.getType(),
                ownerTransformer.toDto(entity.getOwner()),
                reservationDtos
        );
    }

    public VehicleDto toLiteDto(Vehicle entity) {
        return new VehicleDto(
                entity.getId(),
                entity.getBrand(),
                entity.getModel(),
                entity.getType(),
                ownerTransformer.toDto(entity.getOwner()),
                null      // No reservations
        );
    }

}
