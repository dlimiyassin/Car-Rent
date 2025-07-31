import type { Role } from './Role'

export interface UserDto {
  id: number | null;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  roles: Role[];
}
