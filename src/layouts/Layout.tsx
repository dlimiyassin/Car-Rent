import type { ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import logoImage from '../assets/pictures/logo.png';
import { useState } from 'react';
import { Car, HeartPlus, Users, ListOrdered, LayoutDashboard } from 'lucide-react';
import logo from '../assets/pictures/logo-white.png';
import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Facebook, Instagram } from 'lucide-react';
import { Role } from '@/types/Role';
import { Toaster } from 'react-hot-toast';


const Layout = ({ children }: { children: ReactNode }) => {
  const sidebarLinks = [
    { to: '/owner/dashboard', icon: <LayoutDashboard />, label: 'Dashboard' },
    { to: '/owner/reservations', icon: <ListOrdered />, label: 'Reservations' },
    { to: '/owner/vehicles', icon: <Car />, label: 'Vehicules' },
    { to: '/owner/clients', icon: <Users />, label: 'Clients' },
  ];
  const supportLink = { to: '/owner/support', icon: <HeartPlus />, label: 'Support' };
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Sidebar is closed by default
  const [collapsed, setCollapsed] = useState(true);
  const [navOpen, setNavOpen] = useState(false); // For mobile nav

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigateToHome = () => {
    if (!user) {
      navigate('/'); 
    } else {
      navigate('/owner/dashboard');
    }
  }

  // Check if user is authenticated and has 'ROLE_OWNER'
  const isOwner =
    user && Array.isArray(user.roles) && user.roles.includes(Role.OWNER);

  return (
    <div className="flex flex-col w-screen min-h-screen ">
      {/* Navbar/Header */}
      <header className="sticky w-full border-b border-gray-200 bg-[#F5F5F5] p-3 z-50  top-0">
        <div className="flex flex-row items-center justify-between w-full">
          {/* Logo */}
          <div
            onClick={navigateToHome}
            className={`${user ? 'scale-75' : ''} text-3xl font-extrabold hover:cursor-pointer flex items-center`}
          >
            <img src={logoImage} alt="logo" className="h-10" />
            <span className="ml-2 text-black text-2xl font-bold hidden md:inline">
              EliteRide
            </span>
          </div>

          {/* Hamburger for mobile */}
          <button
            className="md:hidden ml-auto p-2 focus:outline-none"
            onClick={() => setNavOpen((open) => !open)}
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex flex-row space-x-5 flex-1 justify-center">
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
                <Link
                  to="/login"
                  className={`border border-gray-200 mr-4 hover:cursor-pointer hover:bg-red-600 hover:text-white text-black px-3 py-1 rounded-xl transition-colors duration-200 ml-auto ${location.pathname === '/login' ? 'bg-red-600 text-white' : 'text-black'}`}
                  onClick={() => setNavOpen(false)}
                >
                  Sign In
                </Link>
              ) : (
                <button
                  onClick={handleLogout}
                  className="border border-gray-200 mr-4 hover:cursor-pointer hover:bg-red-600 hover:text-white text-black px-3 py-1 rounded-xl transition-colors duration-200 ml-auto"
                  aria-label="Logout"
                  style={{ marginLeft: 'auto' }}
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
        {/* Mobile Nav: show only when navOpen is true */}
        {navOpen && (
          <div className="flex flex-col md:hidden mt-4 space-y-2 animate-fade-in-down">
            {!isOwner && (
              <nav className="flex flex-col space-y-2">
                <Link
                  to="/"
                  className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/' ? 'text-red-600 font-bold' : 'text-black'}`}
                  aria-current="page"
                  onClick={() => setNavOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/vehicles"
                  className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/vehicles' ? 'text-red-600 font-bold' : 'text-black'}`}
                  onClick={() => setNavOpen(false)}
                >
                  Our Fleet
                </Link>
                <Link
                  to="/contact"
                  className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/contact' ? 'text-red-600 font-bold' : 'text-black'}`}
                  onClick={() => setNavOpen(false)}
                >
                  Contact US
                </Link>
                <Link
                  to="/about"
                  className={`hover:text-light-blue px-3 py-1 rounded transition-colors duration-200 ${location.pathname === '/about' ? 'text-red-600 font-bold' : 'text-black'}`}
                  onClick={() => setNavOpen(false)}
                >
                  About US
                </Link>
              </nav>
            )}
            <div className="flex flex-col space-y-2 mt-2">
              {!user ? (
                <Link
                  to="/login"
                  className={`border border-gray-200 mr-4 hover:cursor-pointer hover:bg-red-600 hover:text-white text-black px-3 py-1 rounded-xl transition-colors duration-200 ml-auto ${location.pathname === '/login' ? 'bg-red-600 text-white' : 'text-black'}`}
                  onClick={() => setNavOpen(false)}
                >
                  Sign In
                </Link>
              ) : (
                <button
                  onClick={() => { setNavOpen(false); handleLogout(); }}
                  className="hover:text-light-blue text-black px-3 py-1 rounded transition-colors duration-200 hover:border hover:border-light-blue"
                  aria-label="Logout"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="flex flex-1 min-h-0">

      {/* Sidebar: Only show if user is owner */}
      {isOwner && (
        <aside
          className={`bg-[#F5F5F5] shadow-none  flex flex-col transition-all duration-300 ${
            collapsed ? 'w-14' : 'w-56'
          } h-[calc(100vh-64px)] sticky top-[64px]`}
          onMouseEnter={() => setCollapsed(false)}
          onMouseLeave={() => setCollapsed(true)}
          style={{ maxHeight: 'calc(100vh - 64px)' }}
        >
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
      <main className="flex flex-col w-full flex-1 min-h-0 bg-[#F5F5F5]">
        {children}
         <Toaster 
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#ffffff',
              color: '#1f2937',
              borderRadius: '8px',
              padding: '12px 16px',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#4BB543', // green color for success icon
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ff3333', // red color for error icon
                secondary: '#fff',
              },
            },
          }}
        />
        </main>
      </div>

      {/* Footer */}
      {!user && (
      <footer className="bg-black text-white px-6 py-12 relative rounded-t-[3rem]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Description */}
        <div>
          <img
            src={logo}
            alt="Elite Ride Logo"
            className="h-16 mb-4"
          />
          <p className="text-gray-300">
            Reserve your ride with Elite Ride and travel California in comfort.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="/about" className="hover:text-white">About Us</a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Services</h4>
          <ul className="space-y-2 text-gray-300">
            <li>Los Angeles Airport</li>
            <li>San Francisco Airport</li>
            <li>San Diego Airport</li>
            <li>Sacramento Airport</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Contact Links</h4>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} />
              +212 660 169 575
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} />
              info@californiaDrive.com
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-1" />
              San Francisco<br />
              California US
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-gray-500">
          © 2025 Elite Ride. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 mt-4 md:mt-0 text-white text-lg">
          <a href="#" className="hover:text-blue-500">
            <Facebook />
          </a>
          <a href="#" className="hover:text-pink-500">
            <Instagram />
          </a>
        </div>
      </div>
      </footer>
      )}

    </div>
  );
};

export default Layout;
