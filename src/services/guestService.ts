import axios from './axios';
import type { GuestDto } from '../types/GuestDto';

const API_URL = '/api/guests';

export const getAllGuests = async (): Promise<GuestDto[]> => {
  const response = await axios.get<GuestDto[]>(API_URL);
  return response.data;
};

export const getAllGuestsPaged = async (
  page = 0,
  size = 10
): Promise<{ content: GuestDto[]; totalElements: number; totalPages: number }> => {
  const response = await axios.get(`${API_URL}/paged?page=${page}&size=${size}`);
  return response.data;
};

export const getGuestById = async (id: number): Promise<GuestDto> => {
  const response = await axios.get<GuestDto>(`${API_URL}/${id}`);
  return response.data;
};

export const createGuest = async (guest: GuestDto): Promise<GuestDto> => {
  const response = await axios.post<GuestDto>(API_URL, guest);
  return response.data;
};

export const updateGuest = async (guest: GuestDto): Promise<GuestDto> => {
  const response = await axios.put<GuestDto>(API_URL, guest);
  return response.data;
};

export const deleteGuest = async (id: number | null): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const deleteMultipleGuests = async (ids: (number | null)[]) => {
  try {
    const results = await Promise.all(
      ids.map(id => deleteGuest(id))
    );
    return results;
  } catch (error) {
    console.error('Error deleting multiple guests:', error);
    throw error;
  }
};

export const exportGuestsPdf = async (
  guestDtos: GuestDto[],
  fields: string[]
): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, guestDtos, {
    responseType: 'blob',
  });
  return response.data;
};

export const exportGuestsExcel = async (
  guestDtos: GuestDto[],
  fields: string[]
): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, guestDtos, {
    responseType: 'blob',
  });
  return response.data;
};

export const exportGuestsCsv = async (
  guestDtos: GuestDto[],
  fields: string[]
): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, guestDtos, {
    responseType: 'blob',
  });
  return response.data;
};


