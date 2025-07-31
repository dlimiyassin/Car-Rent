import type { Role } from './Role';

export interface JwtPayload {
  sub: string;
  firstName: string;
  lastName: string;
  roles: Role[];
  exp: number;
  iss: string;
}
