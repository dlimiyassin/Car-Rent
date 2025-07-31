import axios from './axios';
import { type VehicleDto } from '../types/entities';

const API_URL = 'http://localhost:8085/api/vehicles';

export const getAllVehicles = () => axios.get(`${API_URL}`);
export const getVehicleById = (id: number) => axios.get(`${API_URL}/${id}`);
export const createVehicle = (vehicle: VehicleDto) => axios.post(`${API_URL}`, vehicle);
export const updateVehicle = (vehicle: VehicleDto) => axios.put(`${API_URL}`, vehicle);
export const deleteVehicle = (id: number) => axios.delete(`${API_URL}/${id}`);



export const exportVehiclesPdf = (vehicleDtos: VehicleDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/pdf?fields=${fields.join(',')}`, vehicleDtos, { responseType: 'blob' });
export const exportVehiclesExcel = (vehicleDtos: VehicleDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/excel?fields=${fields.join(',')}`, vehicleDtos, { responseType: 'blob' });
export const exportVehiclesCsv = (vehicleDtos: VehicleDto[], fields: string[]) =>
  axios.post(`${API_URL}/export/csv?fields=${fields.join(',')}`, vehicleDtos, { responseType: 'blob' });
