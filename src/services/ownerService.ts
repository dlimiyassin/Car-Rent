import axios from './axios';
import type { OwnerDto } from '../types/OwnerDto';

const API_URL = 'http://localhost:8085/api/owners';

export const getAllOwners = async (): Promise<OwnerDto[]> => {
  const response = await axios.get<OwnerDto[]>(API_URL);
  return response.data;
};

export const getOwnerById = async (id: number): Promise<OwnerDto> => {
  const response = await axios.get<OwnerDto>(`${API_URL}/${id}`);
  return response.data;
};

export const createOwner = async (owner: OwnerDto): Promise<OwnerDto> => {
  const response = await axios.post<OwnerDto>(API_URL, owner);
  return response.data;
};

export const updateOwner = async (owner: OwnerDto): Promise<OwnerDto> => {
  const response = await axios.put<OwnerDto>(API_URL, owner);
  return response.data;
};

export const deleteOwner = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const exportOwnersPdf = async (ownerDtos: OwnerDto[], fields: string[]): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, ownerDtos, {
    responseType: 'blob',
  });
  return response.data;
};

export const exportOwnersExcel = async (ownerDtos: OwnerDto[], fields: string[]): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, ownerDtos, {
    responseType: 'blob',
  });
  return response.data;
};

export const exportOwnersCsv = async (ownerDtos: OwnerDto[], fields: string[]): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, ownerDtos, {
    responseType: 'blob',
  });
  return response.data;
};
