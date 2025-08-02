import axios from './axios';
import type { VehicleDto } from '../types/VehicleDto';
import { authService } from './authService';
const API_URL = 'http://localhost:8085/api/vehicles';
const API_FILE = 'http://localhost:8085/api/carImages';

export const getAllVehicles = async () : Promise<VehicleDto[]> => {
  const response = await axios.get<VehicleDto[]>(API_URL);
  return response.data;
};
export const getVehicleById = async (id: number) => {
  const response = await axios.get<VehicleDto>(`${API_URL}/${id}`);
  return response.data;
};
export const createVehicle = async (vehicle: VehicleDto) => {
  const response = await axios.post<VehicleDto>(`${API_URL}`, vehicle);
  return response.data;
};

export const saveVehicleWithImages = async (
  vehicleDto: VehicleDto,
  images: File[]
): Promise<VehicleDto> => {
  const formData = new FormData();
  formData.append("vehicleDtoJson", JSON.stringify(vehicleDto));

  images.forEach((image) => {
    formData.append("vehicleImages", image);
  });

  console.log(formData.get("vehicleDtoJson"));
  
  const response = await axios.post<VehicleDto>(`${API_URL}/save-with-images`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};


export const updateVehicleWithImages = async (
  vehicleDto: VehicleDto,
  newImages: File[],
  deletedImages: string[]
): Promise<VehicleDto> => {
  const formData = new FormData();
  formData.append("vehicleDtoJson", JSON.stringify(vehicleDto));

  newImages.forEach((img) => {
    formData.append("vehicleImages", img);
  });

  formData.append("deletedImages", JSON.stringify(deletedImages));

  const response = await axios.put<VehicleDto>(`${API_URL}/update-with-images`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export async function getCarBlob(imageUrl: string): Promise<Blob> {
  const token = authService.getAccessToken();
  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const response = await axios.get<Blob>(
    `${API_FILE}${imageUrl}`, 
    {
      headers,
      responseType: 'blob',
    }
  );
  return response.data;
}

export const updateVehicle = async (vehicle: VehicleDto) => {
  const response = await axios.put<VehicleDto>(`${API_URL}`, vehicle);
  return response.data;
};
export const deleteVehicle = async (id: number | null) => {
  const response = await axios.delete<VehicleDto>(`${API_URL}/${id}`);
  return response.data;
};

export const deleteMultipleVehicles = async (ids: (number | null)[]) => {
  try {
    const results = await Promise.all(
      ids.map(id => deleteVehicle(id))
    );
    return results;
  } catch (error) {
    console.error('Error deleting multiple vehicles:', error);
    throw error;
  }
};




export const exportVehiclesPdf = async (vehicleDtos: VehicleDto[], fields: string[]) => {
  const response = await axios.post<Blob>(`${API_URL}/export/pdf?fields=${fields.join(',')}`, vehicleDtos, { responseType: 'blob' });
  return response.data;
};
export const exportVehiclesExcel = async (vehicleDtos: VehicleDto[], fields: string[]) => {
  const response = await axios.post<Blob>(`${API_URL}/export/excel?fields=${fields.join(',')}`, vehicleDtos, { responseType: 'blob' });
  return response.data;
};
export const exportVehiclesCsv = async (vehicleDtos: VehicleDto[], fields: string[]) => {
  const response = await axios.post<Blob>(`${API_URL}/export/csv?fields=${fields.join(',')}`, vehicleDtos, { responseType: 'blob' });
  return response.data;
};
