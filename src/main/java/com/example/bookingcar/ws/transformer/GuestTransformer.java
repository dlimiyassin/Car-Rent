package com.example.bookingcar.ws.transformer;

import com.example.bookingcar.ws.dto.GuestDto;
import com.example.bookingcar.models.Guest;
import com.example.bookingcar.zBase.transformer.AbstractTransformer;
import lombok.Setter;
import org.springframework.stereotype.Component;

@Setter
@Component
public class GuestTransformer extends AbstractTransformer<Guest, GuestDto> {
    @Override
    public Guest toEntity(GuestDto dto) {
        if (dto == null) {
            return null;
        }
        Guest entity = new Guest();
        entity.setId(dto.id());
        entity.setName(dto.name());
        entity.setEmail(dto.email());
        entity.setPhoneNumber(dto.phoneNumber());
        entity.setCreatedAt(dto.createdAt());
        return entity;
    }

    @Override
    public GuestDto toDto(Guest entity) {
        if (entity == null) {
            return null;
        }
        return new GuestDto(
                entity.getId(),
                entity.getName(),
                entity.getEmail(),
                entity.getPhoneNumber(),
                entity.getCreatedAt()
        );
    }
}
