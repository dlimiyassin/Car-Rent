import axios from './axios';
import type { ReservationDto } from '../types/ReservationDto';

const API_URL = '/api/reservations';

export const getAllReservations = () => axios.get(`${API_URL}`);
export const getAllReservationsPaged = (page = 0, size = 10) => axios.get(`${API_URL}/paged?page=${page}&size=${size}`);
export const getReservationById = (id: number) => axios.get(`${API_URL}/${id}`);
export const createReservation = (reservation: ReservationDto) => axios.post(`${API_URL}`, reservation);
export const updateReservation = (reservation: ReservationDto) => axios.put(`${API_URL}`, reservation);
export const deleteReservation = (id: number) => axios.delete(`${API_URL}/${id}`);

export const exportReservationsPdf = (reservationDtos: ReservationDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, reservationDtos, { responseType: 'blob' });
export const exportReservationsExcel = (reservationDtos: ReservationDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, reservationDtos, { responseType: 'blob' });
export const exportReservationsCsv = (reservationDtos: ReservationDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, reservationDtos, { responseType: 'blob' });
