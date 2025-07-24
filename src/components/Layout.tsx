import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">CarRent</Link>
      <nav className="space-x-4">
        <Link to="/vehicles" className="hover:underline">Vehicles</Link>
        <Link to="/contact" className="hover:underline">Contact</Link>
        <Link to="/login" className="hover:underline">Login</Link>
        <Link to="/register" className="hover:underline">Register</Link>
      </nav>
    </header>
    <main className="flex-1 bg-gray-50 p-4">{children}</main>
    <footer className="bg-blue-600 text-white text-center p-2">&copy; {new Date().getFullYear()} CarRent. All rights reserved.</footer>
  </div>
);

export default Layout; 