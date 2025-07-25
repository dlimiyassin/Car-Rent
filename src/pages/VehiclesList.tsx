import { useEffect, useState } from 'react';
import api from '../services/axios';

interface Vehicle {
  id: string;
  brand: string;
  model: string;
  type: string;
  // Add other fields as needed
}

const VehiclesList = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.get('/vehicles')
      .then(res => setVehicles(res.data))
      .catch(() => setError('Failed to load vehicles.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Available Vehicles</h2>
      <form className="flex flex-wrap gap-4 mb-8">
        <input className="border p-2 rounded w-40" placeholder="Brand" />
        <input className="border p-2 rounded w-40" placeholder="Model" />
        <select className="border p-2 rounded w-40">
          <option value="">Type</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="Electric">Electric</option>
        </select>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Filter</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading && <div>Loading vehicles...</div>}
        {error && <div className="col-span-3 text-red-500">{error}</div>}
        {!loading && !error && vehicles.length === 0 && (
          <div className="col-span-3 text-center text-gray-500">No vehicles available.</div>
        )}
        {!loading && !error && vehicles.map(vehicle => (
          <div key={vehicle.id} className="bg-white rounded shadow p-4">
            <div className="font-semibold">{vehicle.brand} {vehicle.model}</div>
            <div className="text-sm text-gray-500">{vehicle.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehiclesList; 