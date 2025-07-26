import { useEffect, useState } from 'react';
import { getAllVehicles } from '../services/vehicleService';
import { getAllReservations } from '../services/reservationService';
import type { VehicleDto, ReservationDto } from '../entities';
import carImage from '../assets/pictures/background-2.jpg';

const OwnerDashboard = () => {
  const [tab, setTab] = useState<'cars' | 'reservations'>('cars');
  const [vehicles, setVehicles] = useState<VehicleDto[]>([]);
  const [reservations, setReservations] = useState<ReservationDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (tab === 'cars') {
      getAllVehicles().then(res => setVehicles(res.data)).finally(() => setLoading(false));
    } else {
      getAllReservations().then(res => setReservations(res.data)).finally(() => setLoading(false));
    }
  }, [tab]);

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h2 className="text-3xl font-bold mb-6">Owner Dashboard</h2>
      <div className="flex gap-4 mb-8">
        <button
          className={`px-4 py-2 rounded font-semibold ${tab === 'cars' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setTab('cars')}
        >
          My Cars
        </button>
        <button
          className={`px-4 py-2 rounded font-semibold ${tab === 'reservations' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setTab('reservations')}
        >
          Reservations
        </button>
      </div>
      {tab === 'cars' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading && <div>Loading cars...</div>}
          {!loading && vehicles.length === 0 && <div className="col-span-3 text-center text-gray-500">No cars found.</div>}
          {!loading && vehicles.map(car => (
            <div key={car.id} className="bg-white rounded shadow p-4 flex flex-col items-center">
              <img src={carImage} alt="car" className="w-32 h-20 object-cover rounded mb-2" />
              <div className="font-semibold">{car.brand} {car.model}</div>
              <div className="text-sm text-gray-500">{car.type}</div>
            </div>
          ))}
        </div>
      )}
      {tab === 'reservations' && (
        <div className="space-y-4">
          {loading && <div>Loading reservations...</div>}
          {!loading && reservations.length === 0 && <div className="text-gray-500">No reservations found.</div>}
          {!loading && reservations.map(res => (
            <div key={res.id} className="bg-white rounded shadow p-4">
              <div className="font-semibold">{res.vehicle.brand} {res.vehicle.model}</div>
              <div className="text-sm text-gray-500">{res.startDate} {res.startTime} - {res.endDate}</div>
              <div className="text-sm">Pickup: {res.pickup} | Drop-off: {res.dropOff}</div>
              <div className="text-sm">Status: {res.status} | Payment: {res.payment}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;