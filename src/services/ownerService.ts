import axios from './axios';
import { type OwnerDto } from '../types/entities';

const API_URL = '/api/owners';

export const getAllOwners = () => axios.get(`${API_URL}`);
export const getOwnerById = (id: number) => axios.get(`${API_URL}/${id}`);
export const createOwner = (owner: OwnerDto) => axios.post(`${API_URL}`, owner);
export const updateOwner = (owner: OwnerDto) => axios.put(`${API_URL}`, owner);
export const deleteOwner = (id: number) => axios.delete(`${API_URL}/${id}`);

export const exportOwnersPdf = (ownerDtos: OwnerDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, ownerDtos, { responseType: 'blob' });
export const exportOwnersExcel = (ownerDtos: OwnerDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, ownerDtos, { responseType: 'blob' });
export const exportOwnersCsv = (ownerDtos: OwnerDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, ownerDtos, { responseType: 'blob' });
