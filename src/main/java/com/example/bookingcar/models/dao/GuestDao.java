package com.example.bookingcar.models.dao;
import com.example.bookingcar.models.Guest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.Optional;

@Repository
public interface GuestDao extends JpaRepository<Guest, Long> {

    Page<Guest> findAll(Pageable pageable);

    boolean existsByEmail(String email);

    Optional<Object> findByEmail(String email);
}
