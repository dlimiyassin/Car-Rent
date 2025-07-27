import type { ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import logoImage from '../assets/pictures/logo.png';
import { useState } from 'react';
import { Home, Car, Phone, Info, PanelRightOpen, PanelRightClose } from 'lucide-react'; // Lucide icons

const sidebarLinks = [
  { to: '/', icon: <Home />, label: 'Home' },
  { to: '/vehicles', icon: <Car />, label: 'Our Fleet' },
  { to: '/contact', icon: <Phone />, label: 'Contact US' },
  { to: '/about', icon: <Info />, label: 'About US' },
];

const Layout = ({ children }: { children: ReactNode }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const authButtonClass =
    'hover:text-light-blue text-black px-3 py-1 rounded transition-colors duration-200';

  // Check if user is authenticated and has 'ROLE_OWNER'
  const isOwner =
    user && Array.isArray(user.roles) && user.roles.includes('ROLE_OWNER');

  return (
    <div className="flex w-screen min-h-screen overflow-x-auto overflow-y-hidden">
      {/* Sidebar: Only show if user is owner */}
      {isOwner && (
        <aside
          className={`bg-white shadow-md flex flex-col transition-all duration-300 ${
            collapsed ? 'w-16' : 'w-56'}`}>
          <div
            className="flex items-center justify-between p-4 cursor-pointer"
            onClick={() => setCollapsed((c) => !c)}
          >
            {!collapsed && <img src={logoImage} alt="logo" className="h-10" />}
            <div
              className="ml-auto w-8 h-8 hover:border-light-blue transition-colors duration-200">
              {collapsed ? <PanelRightOpen /> : <PanelRightClose />}
            </div>
          </div>
          <nav className="flex-1 flex flex-col space-y-2 mt-4">
            {sidebarLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center text-black px-4 py-2 rounded transition-colors duration-200 hover:bg-blue-100 hover:text-black  ${  location.pathname === link.to ? 'bg-blue-100 font-semibold' : ''  }`} >
                <span className="text-xl">{link.icon}</span>
                {!collapsed && <span className="ml-3">{link.label}</span>}
              </Link>
            ))}
          </nav>
        </aside>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Navbar/Header */}
        <header className="w-full bg-white p-3 flex justify-between items-center shadow-md z-10">
          {/* Hide logo/title if owner, else show */}
          {!isOwner && (
            <div
              onClick={() => navigate('/')}
              className="text-3xl font-extrabold hover:cursor-pointer flex items-center"
            >
              <img src={logoImage} alt="logo" className="h-10" />
              <span className="ml-2 text-blue-700 font-bold hidden sm:inline">CarRent</span>
            </div>
          )}

          {!isOwner && (
            <nav className="flex flex-row space-x-5 flex-1 justify-center">
              <Link to="/" className={authButtonClass} aria-current="page">
                Home
              </Link>
              <Link to="/vehicles" className={authButtonClass}>
                Our Fleet
              </Link>
              <Link to="/contact" className={authButtonClass}>
                Contact US
              </Link>
              <Link to="/about" className={authButtonClass}>
                About US
              </Link>
            </nav>
          )}
          <div className="flex flex-row space-x-3 ml-auto">
            {!user ? (
              <>
                <Link to="/login" className={authButtonClass}>
                  Login
                </Link>
                <Link to="/register" className={authButtonClass}>
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className={`${authButtonClass} hover:border hover:border-light-blue ml-auto`}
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
