package com.example.bookingcar.zBase.service;

import jakarta.servlet.http.HttpServletResponse;

import java.util.List;

public interface IService<E, D, ID> {

    List<E> findAll();

    E findById(ID id);

    E save(E entity);

    E update(E entity);

    void delete(E entity);

    void exportToPdf(HttpServletResponse response, List<D> dtos, List<String> fieldsShow);

    void exportToExcel(HttpServletResponse response, List<D> dtos, List<String> fieldsShow);

    void exportToCsv(HttpServletResponse response, List<D> dtos, List<String> fieldsShow);

}
