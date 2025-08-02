import type { ReservationDto } from './ReservationDto';
import type { OwnerDto } from './OwnerDto';

export interface VehicleDto {
  id: number | null;
  brand: string;
  model: string;
  type: string;
  owner: OwnerDto | null;
  reservations?: ReservationDto[];
  imagesPaths: string[];
  passengers: number;
  availability: boolean;
}
