import type { PaymentStatus } from "./PaymentStatus";
import type { ReservationStatus } from "./ReservationStatus";
import type { UserDto } from "./UserDto";
import type { VehicleDto } from "./VehicleDto";

export interface ReservationDto {
  id: number | null;
  startDate: string;
  startTime: string;
  endDate: string;
  pickup: string;
  dropOff: string;
  guest: UserDto;
  vehicle: VehicleDto;
  status: ReservationStatus;
  payment: PaymentStatus;
}
