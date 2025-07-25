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
  ADMIN = 'ROLE_ADMIN',
}

// User base class
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  enabled: boolean;
  status: UserStatus;
  roles: Role[];
}

// Guest extends User
export interface Guest extends User {
  // Guest-specific fields can be added here
}

// Owner extends User
export interface Owner extends User {
  companyName: string;
  vehicles: Vehicle[];
}

// Vehicle entity
export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  type: string;
  owner: Owner;
  reservations: Reservation[];
  // Add image fields as needed
}

// Reservation entity
export interface Reservation {
  id: string;
  startDate: string;
  startTime: string;
  endDate: string;
  pickup: string;
  dropOff: string;
  guest: Guest;
  vehicle: Vehicle;
  status: ReservationStatus;
  payment: PaymentStatus;
}

// Message entity
export interface Message {
  id: string;
  fullName: string;
  email: string;
  content: string;
  dateSent: string;
} 