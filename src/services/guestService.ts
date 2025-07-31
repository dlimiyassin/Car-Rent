import axios from './axios';
import type { GuestDto } from '../types/GuestDto';

const API_URL = '/api/guests';

export const getAllGuests = () => axios.get(`${API_URL}`);
export const getAllGuestsPaged = (page = 0, size = 10) => axios.get(`${API_URL}/paged?page=${page}&size=${size}`);
export const getGuestById = (id: number) => axios.get(`${API_URL}/${id}`);
export const createGuest = (guest: GuestDto) => axios.post(`${API_URL}`, guest);
export const updateGuest = (guest: GuestDto) => axios.put(`${API_URL}`, guest);
export const deleteGuest = (id: number) => axios.delete(`${API_URL}/${id}`);

export const exportGuestsPdf = (guestDtos: GuestDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, guestDtos, { responseType: 'blob' });
export const exportGuestsExcel = (guestDtos: GuestDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, guestDtos, { responseType: 'blob' });
export const exportGuestsCsv = (guestDtos: GuestDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, guestDtos, { responseType: 'blob' });
