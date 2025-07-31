import axios from './axios';
import type { MessageDto } from '../types/MessageDto';

const API_URL = '/api/messages';

export const getAllMessages = async (): Promise<MessageDto[]> => {
  const response = await axios.get<MessageDto[]>(API_URL);
  return response.data;
};

export const getAllMessagesPaged = async (
  page = 0,
  size = 10
): Promise<{ content: MessageDto[]; totalElements: number; totalPages: number }> => {
  const response = await axios.get(`${API_URL}/paged?page=${page}&size=${size}`);
  return response.data;
};

export const getMessageById = async (id: number): Promise<MessageDto> => {
  const response = await axios.get<MessageDto>(`${API_URL}/${id}`);
  return response.data;
};

export const createMessage = async (message: MessageDto): Promise<MessageDto> => {
  const response = await axios.post<MessageDto>(API_URL, message);
  return response.data;
};

export const updateMessage = async (message: MessageDto): Promise<MessageDto> => {
  const response = await axios.put<MessageDto>(API_URL, message);
  return response.data;
};

export const deleteMessage = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const exportMessagesPdf = async (
  messageDtos: MessageDto[],
  fields: string[]
): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, messageDtos, {
    responseType: 'blob',
  });
  return response.data;
};

export const exportMessagesExcel = async (
  messageDtos: MessageDto[],
  fields: string[]
): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, messageDtos, {
    responseType: 'blob',
  });
  return response.data;
};

export const exportMessagesCsv = async (
  messageDtos: MessageDto[],
  fields: string[]
): Promise<Blob> => {
  const response = await axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, messageDtos, {
    responseType: 'blob',
  });
  return response.data;
};
