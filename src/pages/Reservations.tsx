import type { Reservation } from '../entities';
import { useEffect, useState } from 'react';
import api from '../services/axios';

const Reservations = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.get('/reservations/mine')
      .then(res => setReservations(res.data))
      .catch(() => setError('Failed to load reservations.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">My Reservations</h2>
      {loading && <div>Loading reservations...</div>}
      {error && <div className="text-red-500">{error}</div>}
      {!loading && !error && reservations.length === 0 && (
        <div className="text-gray-500">You have no past reservations.</div>
      )}
      {!loading && !error && reservations.length > 0 && (
        <div className="space-y-4">
          {reservations.map(res => (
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

export default Reservations; 