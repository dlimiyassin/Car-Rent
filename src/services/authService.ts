// services/authService.ts
import api from './axios';
import { jwtDecode } from 'jwt-decode';
import { BehaviorSubject } from 'rxjs';
import type { JwtPayload } from '../types/JwtPayload';
import type { Role } from '../types/Role';
import type { UserDto } from '../types/UserDto';

export type AuthTokens = {
  accessToken: string;
  refreshToken?: string;
};

class AuthService {
  private isRefreshing = false;
  private subscribers: ((token: string) => void)[] = [];
  private userSubject = new BehaviorSubject<UserDto | null>(this.decode());
  private loggedInSubject = new BehaviorSubject<boolean>(!!this.getAccessToken());

  public user$ = this.userSubject.asObservable();
  public loggedIn$ = this.loggedInSubject.asObservable();

  public saveTokens(tokens: AuthTokens) {
    localStorage.setItem('accessToken', tokens.accessToken);
    if (tokens.refreshToken) {
      localStorage.setItem('refreshToken', tokens.refreshToken);
    }
  }

  public getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  public getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  public removeTokens() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

public decodeUser(token: string): UserDto | null {
    try {
      const decoded = jwtDecode<JwtPayload>(token);

      return {
        id: decoded.sub,
        firstName: decoded.firstName,
        lastName: decoded.lastName,
        email: decoded.sub, // sub is the email in your JWT
        phoneNumber: '',    // Not in JWT, so set as empty or fetch separately
        roles: decoded.roles || [],
      };
    } catch (error) {
      console.error('Failed to decode JWT:', error);
      return null;
    }
  }

  public async login(email: string, password: string): Promise<UserDto> {
    const res = await api.post('/auth/login', { email, password });
    const { accessToken, refreshToken } = res.data;
    this.saveTokens({ accessToken, refreshToken });
    const user = this.decodeUser(accessToken);
    if (!user) throw new Error('Invalid token');
    this.userSubject.next(user);
    this.loggedInSubject.next(true);
    return user;
  }

  public async register(userData: Partial<UserDto>): Promise<UserDto> {
    const res = await api.post('/auth/register', userData);
    const { accessToken, refreshToken } = res.data;
    this.saveTokens({ accessToken, refreshToken });
    const user = this.decodeUser(accessToken);
    if (!user) throw new Error('Invalid token');
    this.userSubject.next(user);
    this.loggedInSubject.next(true);
    return user;
  }

  public logout() {
    this.removeTokens();
    this.userSubject.next(null);
    this.loggedInSubject.next(false);
  }

  public isConnected(): boolean {
    return !!this.getAccessToken();
  }

  public async refreshAccessToken(): Promise<string> {
    if (this.isRefreshing) {
      return new Promise((resolve) => this.subscribers.push(resolve));
    }

    this.isRefreshing = true;
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      this.logout();
      throw new Error('No refresh token available');
    }

    try {
      const res = await api.post('/auth/refresh-token', { refreshToken });
      const { accessToken, refreshToken: newRefreshToken } = res.data;
      this.saveTokens({ accessToken, refreshToken: newRefreshToken });
      const user = this.decodeUser(accessToken);
      this.userSubject.next(user);
      this.subscribers.forEach((cb) => cb(accessToken));
      return accessToken;
    } catch (err) {
      console.log('Error refreshing token:', err);
      
      this.logout();
      throw new Error('Session expired');
    } finally {
      this.isRefreshing = false;
      this.subscribers = [];
    }
  }

  public decode(): UserDto | null {
    const token = this.getAccessToken();
    return token ? this.decodeUser(token) : null;
  }

  public getRoleLabel(role: string): string {
    const map: Record<string, string> = {
      ROLE_USER: 'User',
      ROLE_OWNER: 'Owner',
    };
    return map[role] || 'Role_Name';
  }

  public hasRole(role: Role): boolean {
    const user = this.userSubject.value;
    return user?.roles?.includes(role) || false;
  }
}

export const authService = new AuthService();
