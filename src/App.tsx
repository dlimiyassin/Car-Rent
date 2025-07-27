import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense } from 'react';
import './index.css';
import Home from './pages/Home';
import VehiclesList from './pages/VehiclesList';
import VehicleDetails from './pages/VehicleDetails';
import Contact from './pages/Contact';
import Register from './pages/Register';
import Login from './pages/Login';
import OwnerDashboard from './pages/OwnerDashboard';
import Layout from './components/Layout';
import Reservations from './pages/Reservations';
import About from './pages/about';

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
        <Layout>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/vehicles" element={<VehiclesList />} />
            <Route path="/vehicles/:id" element={<VehicleDetails />} />
            <Route path="/contact" element={<Contact />} />
             <Route path="/about" element={<About />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/reservations" element={<Reservations />} />
            {/* Dashboards and protected routes will be added here */}
            <Route path='/owner-dashboard' element={<OwnerDashboard />}/>
          </Routes>
        </Layout>
      </Suspense>
    </Router>
  );
}

export default App;
