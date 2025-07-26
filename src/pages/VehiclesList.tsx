import { useEffect, useState } from 'react';
import { getAllVehicles } from '../services/vehicleService';
import type { VehicleDto } from '../entities';
import carImage from '../assets/pictures/background-3.jpg';

const VehiclesList = () => {
  const [vehicles, setVehicles] = useState<VehicleDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAllVehicles()
      .then(res => setVehicles(res.data))
      .catch(() => setError('Failed to load vehicles.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Available Vehicles</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading && <div>Loading vehicles...</div>}
        {error && <div className="col-span-3 text-red-500">{error}</div>}
        {!loading && !error && vehicles.length === 0 && (
          <div className="col-span-3 text-center text-gray-500">No vehicles available.</div>
        )}
        {!loading && !error && vehicles.map(vehicle => (
          <div key={vehicle.id} className="bg-white rounded shadow p-4 flex flex-col items-center">
            <img src={carImage} alt="car" className="w-32 h-20 object-cover rounded mb-2" />
            <div className="font-semibold">{vehicle.brand} {vehicle.model}</div>
            <div className="text-sm text-gray-500">{vehicle.type}</div>
            <div className="text-xs text-gray-400 mt-1">ID: {vehicle.id}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehiclesList;