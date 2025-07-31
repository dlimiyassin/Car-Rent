import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authService } from '../../services/authService';
import type { UserDto } from '../../types/entities';

interface AuthContextType {
  user: UserDto | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Partial<UserDto>) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserDto | null>(authService.decode());
  const [token, setToken] = useState<string | null>(authService.getAccessToken());

  useEffect(() => {
    const userSubscription = authService.user$.subscribe(setUser);
    const loggedInSubscription = authService.loggedIn$.subscribe(isLoggedIn => {
      if (!isLoggedIn) {
        setToken(null);
      } else {
        setToken(authService.getAccessToken());
      }
    });

    return () => {
      userSubscription.unsubscribe();
      loggedInSubscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    const loggedInUser = await authService.login(email, password);
    setUser(loggedInUser);
    setToken(authService.getAccessToken());
  };

  const register = async (userData: Partial<UserDto>) => {
    const registeredUser = await authService.register(userData);
    setUser(registeredUser);
    setToken(authService.getAccessToken());
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setToken(null);
  };

  const isAuthenticated = !!user && !!token;

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};




export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
