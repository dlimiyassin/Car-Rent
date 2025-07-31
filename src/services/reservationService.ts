import axios from './axios';
import type { ReservationDto } from '../types/ReservationDto';

const API_URL = '/api/reservations';

export const getAllReservations = async (): Promise<ReservationDto[]> => {
  const response = await axios.get<ReservationDto[]>(API_URL);
  return response.data;
};

export const getAllReservationsPaged = async (
  page = 0,
  size = 10
): Promise<{ content: ReservationDto[]; totalElements: number; totalPages: number }> => {
  const response = await axios.get(`${API_URL}/paged?page=${page}&size=${size}`);
  return response.data;
};

export const getReservationById = async (id: number): Promise<ReservationDto> => {
  const response = await axios.get<ReservationDto>(`${API_URL}/${id}`);
  return response.data;
};

export const createReservation = async (reservation: ReservationDto): Promise<ReservationDto> => {
  const response = await axios.post<ReservationDto>(API_URL, reservation);
  return response.data;
};

export const updateReservation = async (reservation: ReservationDto): Promise<ReservationDto> => {
  const response = await axios.put<ReservationDto>(API_URL, reservation);
  return response.data;
};

export const deleteReservation = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const exportReservationsPdf = async (
  reservationDtos: ReservationDto[],
  fields: string[]
): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, reservationDtos, {
    responseType: 'blob',
  });
  return response.data;
};

export const exportReservationsExcel = async (
  reservationDtos: ReservationDto[],
  fields: string[]
): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, reservationDtos, {
    responseType: 'blob',
  });
  return response.data;
};

export const exportReservationsCsv = async (
  reservationDtos: ReservationDto[],
  fields: string[]
): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, reservationDtos, {
    responseType: 'blob',
  });
  return response.data;
};
