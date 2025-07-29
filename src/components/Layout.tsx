import type { ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import logoImage from '../assets/pictures/logo.png';
import { useState } from 'react';
import { Car, HeartPlus, Users, ListOrdered, LayoutDashboard } from 'lucide-react';


const Layout = ({ children }: { children: ReactNode }) => {
  const sidebarLinks = [
    { to: '/admin-dashboard', icon: <LayoutDashboard />, label: 'Dashboard' },
    { to: '/reservations', icon: <ListOrdered />, label: 'Reservations' },
    { to: '/vehicles', icon: <Car />, label: 'Vehicules' },
    { to: '/clients', icon: <Users />, label: 'Clients' },
  ];
  const supportLink = { to: '/support', icon: <HeartPlus />, label: 'Support' };
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Sidebar is closed by default
  const [collapsed, setCollapsed] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Check if user is authenticated and has 'ROLE_OWNER'
  const isOwner =
    user && Array.isArray(user.roles) && user.roles.includes('ROLE_OWNER');

  return (
    <div className="flex w-screen min-h-screen overflow-x-auto overflow-y-hidden">
      {/* Sidebar: Only show if user is owner */}
      {isOwner && (
        <aside
          className={`bg-white shadow-md flex flex-col transition-all duration-300 ${
            collapsed ? 'w-14' : 'w-56'
          }`}
          onMouseEnter={() => setCollapsed(false)}
          onMouseLeave={() => setCollapsed(true)}
        >
          <div className="flex flex-col items-center justify-center pt-5">
            <img
              src={logoImage}
              alt="logo"
              className="w-10 mx-auto transition-all duration-300"
            />
            <span
              className={`mt-2 text-xl font-bold text-black transition-all duration-300 ${
                collapsed ? 'opacity-0 w-0' : 'opacity-100 w-auto'
              }`}
              style={{
                transitionProperty: 'opacity, width',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              }}
            >
              EliteRide
            </span>
          </div>
          <nav className="flex-1 flex flex-col space-y-2 mt-4">
            {sidebarLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center text-black px-4 py-2 rounded transition-all duration-300 hover:bg-blue-100 hover:text-black ${
                  location.pathname === link.to ? 'bg-blue-100 font-semibold' : ''
                }`}
              >
                <span className="text-xl transition-all duration-300">{link.icon}</span>
                <span
                  className={`ml-3 transition-all duration-300 ${
                    collapsed ? 'opacity-0 w-0' : 'opacity-100 w-auto'
                  }`}
                  style={{
                    transitionProperty: 'opacity, width',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>
          {/* Support link at the bottom */}
          <div className={`${collapsed ? '' : 'flex justify-center'} mt-auto mb-4`}>
            <Link
              to={supportLink.to}
              className={`flex items-center text-black px-4 py-2 rounded transition-all duration-300 hover:bg-blue-100 hover:text-black ${
                location.pathname === supportLink.to ? 'bg-blue-100 font-semibold' : ''
              }`}
            >
              <span className="text-xl transition-all duration-300">{supportLink.icon}</span>
              <span
                className={`ml-3 transition-all duration-300 ${
                  collapsed ? 'opacity-0 w-0' : 'opacity-100 w-auto'
                }`}
                style={{
                  transitionProperty: 'opacity, width',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                }}
              >
                {supportLink.label}
              </span>
            </Link>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Navbar/Header */}
        <header className="w-full bg-white p-3 flex justify-between items-center z-10">
          {/* Hide logo/title if owner, else show */}
          {!isOwner && (
            <div
              onClick={() => navigate('/')}
              className="text-3xl font-extrabold hover:cursor-pointer flex items-center"
            >
              <img src={logoImage} alt="logo" className="h-10" />
              <span className="ml-2 text-black text-2xl font-bold hidden sm:inline">
                EliteRide
              </span>
            </div>
          )}

          {!isOwner && (
            <nav className="flex flex-row space-x-5 flex-1 justify-center">
              <Link
                to="/"
                className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/' ? 'text-red-600 font-bold' : 'text-black'}`}
                aria-current="page"
              >
                Home
              </Link>
              <Link
                to="/vehicles"
                className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/vehicles' ? 'text-red-600 font-bold' : 'text-black'}`}
              >
                Our Fleet
              </Link>
              <Link
                to="/contact"
                className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/contact' ? 'text-red-600 font-bold' : 'text-black'}`}
              >
                Contact US
              </Link>
              <Link
                to="/about"
                className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/about' ? 'text-red-600 font-bold' : 'text-black'}`}
              >
                About US
              </Link>
            </nav>
          )}
          <div className="flex flex-row space-x-3 ml-auto">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/login' ? 'text-red-600 font-bold' : 'text-black'}`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/register' ? 'text-red-600 font-bold' : 'text-black'}`}
                >
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="hover:text-light-blue text-black px-3 py-1 rounded transition-colors duration-200 hover:border hover:border-light-blue ml-auto"
                aria-label="Logout"
                style={{ marginLeft: 'auto' }}
              >
                Logout
              </button>
            )}
          </div>
        </header>
        <main className="flex flex-col w-full flex-1 min-h-0">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
