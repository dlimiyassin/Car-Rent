package com.example.bookingcar.ws.transformer;

import com.example.bookingcar.ws.dto.MessageDto;
import com.example.bookingcar.models.Message;
import com.example.bookingcar.zBase.transformer.AbstractTransformer;
import lombok.Setter;
import org.springframework.stereotype.Component;

@Setter
@Component
public class MessageTransformer extends AbstractTransformer<Message, MessageDto> {
    @Override
    public Message toEntity(MessageDto dto) {
        if (dto == null) {
            return null;
        }
        Message entity = new Message();
        entity.setId(dto.id());
        entity.setFullName(dto.fullName());
        entity.setEmail(dto.email());
        entity.setContent(dto.content());
        entity.setDateSent(dto.dateSent());
        return entity;
    }

    @Override
    public MessageDto toDto(Message entity) {
        if (entity == null) {
            return null;
        }
        return new MessageDto(
                entity.getId(),
                entity.getFullName(),
                entity.getEmail(),
                entity.getContent(),
                entity.getDateSent()
        );
    }
}
