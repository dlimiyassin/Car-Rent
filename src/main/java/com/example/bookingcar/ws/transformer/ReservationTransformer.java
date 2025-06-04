package com.example.bookingcar.ws.transformer;

import com.example.bookingcar.ws.dto.ReservationDto;
import com.example.bookingcar.models.Reservation;
import com.example.bookingcar.zBase.transformer.AbstractTransformer;
import lombok.Setter;
import org.springframework.stereotype.Component;

@Setter
@Component
public class ReservationTransformer extends AbstractTransformer<Reservation, ReservationDto> {

    private final GuestTransformer guestTransformer;
    private final VehicleTransformer vehicleTransformer;

    public ReservationTransformer(GuestTransformer guestTransformer,VehicleTransformer vehicleTransformer) {
        this.guestTransformer = guestTransformer;
        this.vehicleTransformer = vehicleTransformer;
    }

    @Override
    public Reservation toEntity(ReservationDto dto) {
        if (dto == null) {
            return null;
        }
        Reservation entity = new Reservation();
        entity.setId(dto.id());
        entity.setStartDate(dto.startDate());
        entity.setStartTime(dto.startTime());
        entity.setEndDate(dto.endDate());
        entity.setPickup(dto.pickup());
        entity.setDropOff(dto.dropOff());
        entity.setStatus(dto.status());
        entity.setPayment(dto.payment());

        if (dto.guest() != null) {
            entity.setGuest(guestTransformer.toEntity(dto.guest()));
        }

        if (dto.vehicle() != null) {
            entity.setVehicle(vehicleTransformer.toEntity(dto.vehicle()));
        }

        return entity;
    }

    @Override
    public ReservationDto toDto(Reservation entity) {
        if (entity == null) return null;

        return new ReservationDto(
                entity.getId(),
                entity.getStartDate(),
                entity.getStartTime(),
                entity.getEndDate(),
                entity.getPickup(),
                entity.getDropOff(),
                entity.getStatus(),
                entity.getPayment(),
                guestTransformer.toDto(entity.getGuest()),
                vehicleTransformer.toLiteDto(entity.getVehicle())
        );
    }

}
