package com.example.bookingcar.service.facade;

import jakarta.mail.MessagingException;

public interface MailService {
    void sendSimpleMail(String to, String subject, String text);
}
