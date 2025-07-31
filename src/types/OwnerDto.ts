import type { UserDto } from './UserDto'
import type { VehicleDto } from './VehicleDto';

export interface OwnerDto extends UserDto {
  companyName: string;
  vehicles?: VehicleDto[];
}
