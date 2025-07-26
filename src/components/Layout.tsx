import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import backgroundImage from '../assets/pictures/background-1.jpg';
import logoImage from '../assets/pictures/logo.png';
import { Role } from '../entities';

const Layout = ({ children }: { children: ReactNode }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  

  const authButtonClass =
    'hover:text-light-blue text-black px-3 py-1 rounded transition-colors duration-200';

  return (
    <div
      className="w-screen h-screen overflow-x-auto overflow-y-hidden bg-fixed bg-center bg-cover"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className=""> {/* overlay for readability */}
        <header className="bg-white text-white p-4 flex justify-between items-center shadow-md ">
          <div onClick={() => navigate('/')} className="text-3xl font-extrabold hover:cursor-pointer">
              <img src={logoImage} alt="logo" className="h-10" />
          </div>

            <div className='flex flex-row space-x-5'>
            {user?.roles?.includes(Role.OWNER) && (
              <Link to="/admin-dashboard" className={authButtonClass} aria-current="page">
                Dashboard
              </Link>
            )}
            <Link to="/vehicles" className={authButtonClass}>Vehicles</Link>
            <Link to="/contact" className={authButtonClass}>Contact</Link>
            </div>
            <div className='flex flex-row space-x-3'>
            {!user ? (
              <>
                <Link to="/login" className={authButtonClass}>Login</Link>
                <Link to="/register" className={authButtonClass}>Register</Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className={`${authButtonClass} hover:border hover:border-light-blue`}
                aria-label="Logout"
              >
                Logout
              </button>
            )}
            </div>

        </header>

        <main className="flex-grow p-6 max-w-7xl mx-auto">{children}</main>
      </div>

    </div>
  );
};

export default Layout;
