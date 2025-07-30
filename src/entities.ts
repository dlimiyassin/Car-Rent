

// DTOs for API communication
export interface ReservationDto {
  id?: string;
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

export interface ReservedDateRangeDto {
  startDate: string;
  endDate: string;
}

export interface OwnerDto extends UserDto {
  companyName: string;
  vehicles?: VehicleDto[];
}
export interface UserDto {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  roles: Role[];
}

export interface GuestDto {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  roles: Role[];
}

export interface VehicleDto {
  id?: string;
  brand: string;
  model: string;
  type: string;
  owner: OwnerDto | null;
  reservations?: ReservationDto[];
  images: string[]
  passengers: number;
  availability: boolean
}

export interface MessageDto {
  id?: string;
  fullName: string;
  email: string;
  content: string;
  dateSent: string;
}

// User status enum
export enum UserStatus {
  ENABLED = 'Enabled',
  PENDING = 'Pending',
  DISABLED = 'Disabled',
}

// Reservation status enum
export enum ReservationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELED = 'CANCELED',
}

// Payment status enum
export enum PaymentStatus {
  PAID = 'PAID',
  UNPAID = 'UNPAID',
  FAILED = 'FAILED',
}

// Role enum
export enum Role {
  USER = 'ROLE_USER',
  OWNER = 'ROLE_OWNER',
}

export interface JwtPayload {
  sub: string;
  firstName: string;
  lastName: string;
  roles: Role[];
  exp: number;
  iss: string;
}