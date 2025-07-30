import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense } from 'react';
import './index.css';
import Home from './pages/Home';
import VehiclesList from './pages/VehiclesList';
import VehicleDetails from './pages/VehicleDetails';
import Contact from './pages/Contact';
import Register from './pages/Register';
import Login from './pages/Login';
import OwnerDashboard from './owner-profile/OwnerDashboard';
import Layout from './components/Layout';
import About from './pages/about';
import OwnerVehiclesList from './owner-profile/owner-vehicles-list';
import OwnerReservationsList from './owner-profile/owner-reservations';
import OwnerClientList from './owner-profile/owner-client-list';
import OwnerSupport from './owner-profile/owner-support';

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

            {/* Owner routes */}
            <Route path="/owner" element={<Navigate to="/owner/dashboard" replace /> }/>
            <Route path='/owner/dashboard' element={<OwnerDashboard />}/>
            <Route path="/owner/reservations" element={<OwnerReservationsList />} />
            <Route path="/owner/vehicles" element={<OwnerVehiclesList />} />
            <Route path="/owner/clients" element={<OwnerClientList />} />
            <Route path="/owner/support" element={<OwnerSupport />} />
          </Routes>
        </Layout>
      </Suspense>
    </Router>
  );
}

export default App;
