import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense } from 'react';
import './index.css';
import Home from './features/pages/Home';
import VehiclesList from './features/pages/VehiclesList';
import VehicleDetails from './features/pages/VehicleDetails';
import Contact from './features/pages/Contact';
import Register from './features/auth/Register';
import Login from './features/auth/Login';
import OwnerDashboard from './features/owner-profile/OwnerDashboard';
import Layout from './layouts/Layout';
import About from './features/pages/about';
import OwnerReservationsList from './features/owner-profile/owner-reservations';
import OwnerClientList from './features/owner-profile/owner-client-list';
import OwnerSupport from './features/owner-profile/owner-support';
import ScrollToTop from './components/ScrollToTop';
import OwnerCreateVehicle from './features/owner-profile/vehicles/owner-create-vehicle';
import OwnerVehicleDetails from './features/owner-profile/vehicles/owner-vehicle-details';
import OwnerVehiclesList from './features/owner-profile/vehicles/owner-vehicles-list';

function App() {
  return (
    <Router>
      <ScrollToTop />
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

            {/* Owner routes */}
            <Route path="/owner" element={<Navigate to="/owner/dashboard" replace /> }/>
            <Route path='/owner/dashboard' element={<OwnerDashboard />}/>
            <Route path="/owner/reservations" element={<OwnerReservationsList />} />
            <Route path="/owner/vehicles" element={<OwnerVehiclesList />} />
            <Route path="/Owner/vehicles/create" element={<OwnerCreateVehicle />} />
            <Route path="/Owner/vehicles/:id" element={<OwnerVehicleDetails />} />
            <Route path="/owner/clients" element={<OwnerClientList />} />
            <Route path="/owner/support" element={<OwnerSupport />} />
          </Routes>
        </Layout>
      </Suspense>
    </Router>
  );
}

export default App;
