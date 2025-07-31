import axios from './axios';
import { type UserDto } from '../types/entities';

const API_URL = '/api/guests';

export const getAllUsers = () => axios.get(`${API_URL}`);
export const getAllUsersPaged = (page = 0, size = 10) => axios.get(`${API_URL}/paged?page=${page}&size=${size}`);
export const getUserById = (id: number) => axios.get(`${API_URL}/${id}`);
export const createUser = (user: UserDto) => axios.post(`${API_URL}`, user);
export const updateUser = (user: UserDto) => axios.put(`${API_URL}`, user);
export const deleteUser = (id: number) => axios.delete(`${API_URL}/${id}`);

export const exportUsersPdf = (userDtos: UserDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, userDtos, { responseType: 'blob' });
export const exportUsersExcel = (userDtos: UserDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, userDtos, { responseType: 'blob' });
export const exportUsersCsv = (userDtos: UserDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, userDtos, { responseType: 'blob' });
