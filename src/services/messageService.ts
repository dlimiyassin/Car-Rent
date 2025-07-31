import axios from './axios';
import type { MessageDto } from '../types/MessageDto';

const API_URL = '/api/messages';

export const getAllMessages = () => axios.get(`${API_URL}`);
export const getAllMessagesPaged = (page = 0, size = 10) => axios.get(`${API_URL}/paged?page=${page}&size=${size}`);
export const getMessageById = (id: number) => axios.get(`${API_URL}/${id}`);
export const createMessage = (message: MessageDto) => axios.post(`${API_URL}`, message);
export const updateMessage = (message: MessageDto) => axios.put(`${API_URL}`, message);
export const deleteMessage = (id: number) => axios.delete(`${API_URL}/${id}`);

export const exportMessagesPdf = (messageDtos: MessageDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, messageDtos, { responseType: 'blob' });
export const exportMessagesExcel = (messageDtos: MessageDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, messageDtos, { responseType: 'blob' });
export const exportMessagesCsv = (messageDtos: MessageDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, messageDtos, { responseType: 'blob' });
