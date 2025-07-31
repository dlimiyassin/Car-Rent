import { useEffect, useState } from 'react';
import { type VehicleDto } from '../../types/VehicleDto';
import {
  getAllVehicles,
  createVehicle,
  updateVehicle,
  deleteVehicle
} from '@/services/vehicleService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover } from '@/components/ui/popover';
import { Loader2, Plus, Pencil, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const initialForm: Partial<VehicleDto> = {
  brand: '',
  model: '',
  availability: false,
  owner: undefined
};

const OwnerVehiclesList = () => {
  const [vehicles, setVehicles] = useState<VehicleDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<VehicleDto>>(initialForm);
  const [editId, setEditId] = useState<number | null >(null);
  const [deleteId, setDeleteId] = useState<number | null >(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const fetchVehicles = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getAllVehicles();
      setVehicles(data);
    } catch (err) {
      setError('Error fetching vehicles :'+ err);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    setForm(initialForm);
    setEditId(null);
    setShowModal(true);
  };

  const handleEdit = (vehicle: VehicleDto) => {
    setForm(vehicle);
    setEditId(vehicle.id);
    setShowModal(true);
  };

  const handleDelete = (id: number | null) => {
    setDeleteId(id);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (deleteId !== null) {
      setIsLoading(true);
      await deleteVehicle(deleteId);
      setShowDeleteConfirm(false);
      setDeleteId(null);
      fetchVehicles();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editId) {
        await updateVehicle({ ...form, id: editId } as unknown as VehicleDto);
      } else {
        await createVehicle(form as VehicleDto);
      }
      setShowModal(false);
      fetchVehicles();
    } catch (err) {
      setError('Error saving vehicle :'+ err);
    }
    setIsLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <span>Owner Vehicles List</span>
        <Button variant="outline" size="icon" onClick={handleAdd}>
          <Plus className="w-5 h-5" />
        </Button>
      </h2>
      {isLoading && (
        <div className="flex items-center justify-center h-40">
          <Loader2 className="animate-spin w-8 h-8 text-primary" />
        </div>
      )}
      {error && <div className="text-red-500 mb-4">{error}</div>}
      <AnimatePresence>
        {vehicles.map((vehicle) => (
          <motion.div
            key={vehicle.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="border p-4 mb-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="text-xl font-semibold">{vehicle.brand} {vehicle.model}</h3>
              <p className="text-gray-600">id: {vehicle.id}</p>
              <p className="text-gray-600">Availability: {vehicle.availability}</p>
              <p className="text-gray-600">Owner: {vehicle.owner?.firstName}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={() => handleEdit(vehicle)}>
                <Pencil className="w-5 h-5 text-blue-500" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(vehicle.id)}>
                <Trash2 className="w-5 h-5 text-red-500" />
              </Button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      {/* Modal for Add/Edit Vehicle */}
      <Popover open={showModal} onOpenChange={setShowModal}>
        {showModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md"
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-bold mb-2">{editId ? 'Edit Vehicle' : 'Add Vehicle'}</h3>
                <Label htmlFor="brand">Brand</Label>
                <Input name="brand" value={form.brand || ''} onChange={handleInputChange} required />
                <Label htmlFor="model">Model</Label>
                <Input name="model" value={form.model || ''} onChange={handleInputChange} required />
                <Label htmlFor="availability">Availability</Label>
                <Input name="availability" value={form.availability ?  'Available' : 'Occupied'} onChange={handleInputChange} required />
                <div className="flex gap-2 justify-end pt-4">
                  <Button type="button" variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
                  <Button type="submit">{editId ? 'Update' : 'Add'}</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </Popover>
      {/* Delete Confirmation Modal */}
      <Popover open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-lg shadow-lg p-8 w-full max-w-sm"
            >
              <h3 className="text-xl font-bold mb-4">Delete Vehicle?</h3>
              <p className="mb-6">Are you sure you want to delete this vehicle?</p>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>Cancel</Button>
                <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
              </div>
            </motion.div>
          </div>
        )}
      </Popover>
    </div>
  );
};

export default OwnerVehiclesList;