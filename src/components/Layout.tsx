import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext'; // adjust the path if needed

const Layout = ({ children }: { children: ReactNode }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const authButtonClass =
    'hover:underline text-white border border-white px-2 py-1 rounded';

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white">CarRent</Link>
        <nav className="space-x-2">
          <Link to="/vehicles" className="hover:underline text-white">Vehicles</Link>
          <Link to="/contact" className="hover:underline text-white">Contact</Link>

          {!user ? (
            <>
              <Link to="/login" className={authButtonClass}>Login</Link>
              <Link to="/register" className={authButtonClass}>Register</Link>
            </>
          ) : (
            <button 
                onClick={handleLogout} 
                className={`${authButtonClass} bg-transparent`}>
                  Logout
            </button>
          )}
        </nav>
      </header>

      <main className="flex-1 bg-gray-50 p-4">{children}</main>

      <footer className="bg-blue-600 text-white text-center p-2">
        &copy; {new Date().getFullYear()} CarRent. All rights reserved.
      </footer>
    </div>
  );
};

export default Layout;
