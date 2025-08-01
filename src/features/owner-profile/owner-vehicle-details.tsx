"use client";

import { useParams, useNavigate } from 'react-router-dom';
import { MoveLeft } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { getVehicleById, updateVehicle } from '@/services/vehicleService';
import type { VehicleDto } from '@/types/VehicleDto';
import type { OwnerDto } from '@/types/OwnerDto';
import { getAllOwners } from '@/services/ownerService';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const OwnerVehicleDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState<VehicleDto | null>(null);
  const [owners, setOwners] = useState<OwnerDto[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [deletedImages, setDeletedImages] = useState<string[]>([]);
console.log(deletedImages);

  useEffect(() => {
    (async () => {
      const data = await getVehicleById(Number(id));
      setVehicle(data);
      const all = await getAllOwners();
      setOwners(all);
    })();
  }, [id]);

  const handleInfoChange = <K extends keyof VehicleDto>(field: K, value: VehicleDto[K]) => {
    if (!vehicle) return;
    setVehicle({ ...vehicle, [field]: value });
  };

  const handleOwnerChange = (ownerId: number) => {
    const found = owners.find((o) => o.id === ownerId) || null;
    handleInfoChange('owner', found);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setNewImages((prev) => [...prev, ...Array.from(files)]);
    }
  };

  const handleImageRemove = (img: string | File) => {
    if (typeof img === 'string') {
      setDeletedImages((prev) => [...prev, img]);
      setVehicle((prev) => (prev ? { ...prev, images: prev.images.filter((i) => i !== img) } : null));
    } else {
      setNewImages((prev) => prev.filter((f) => f !== img));
    }
  };

  const handleSubmit = async () => {
    if (!vehicle || vehicle.id == null) return;
    setIsSubmitting(true);
    try {
      await updateVehicle(vehicle);
      navigate(-1);
    } catch {
      console.error('Update failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!vehicle) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Vehicle Not Found</h2>
        <Button onClick={() => navigate(-1)} className="bg-red-600 text-white">
          <MoveLeft className="w-4 h-4 mr-2" /> Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="w-[95%] m-6 p-6 bg-white rounded-md border border-gray-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="text-3xl text-red-600 font-bold">Edit Vehicle</div>
        <div className="flex flex-row gap-4 items-center">
          <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-red-600 text-white">
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button variant="outline" onClick={() => navigate(-1)}>
            <MoveLeft className="w-4 h-4 mr-2" /> Back
          </Button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Vehicle Info */}
        <fieldset className="space-y-4">
          <div>
            <Label>Brand</Label>
            <Input className='border border-gray-400 shadow-none' value={vehicle.brand} onChange={(e) => handleInfoChange('brand', e.target.value)} />
          </div>
          <div>
            <Label>Model</Label>
            <Input className='border border-gray-400 shadow-none' value={vehicle.model} onChange={(e) => handleInfoChange('model', e.target.value)} />
          </div>
          <div>
            <Label>Type</Label>
            <Input className='border border-gray-400 shadow-none' value={vehicle.type} onChange={(e) => handleInfoChange('type', e.target.value)} />
          </div>
          <div>
            <Label>Passengers</Label>
            <Input
            className='border border-gray-400 shadow-none'
              type="number"
              value={vehicle.passengers}
              onChange={(e) => handleInfoChange('passengers', Number(e.target.value))}
            />
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Checkbox
              id="availability"
              checked={vehicle.availability}
              onCheckedChange={(val) => handleInfoChange('availability', !!val)}
            />
            <Label htmlFor="availability">Available</Label>
          </div>
          <div>
            <Label>Owner</Label>
            <Select
              value={vehicle.owner?.id?.toString() ?? ''}
              onValueChange={(val) => handleOwnerChange(Number(val))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select owner..." />
              </SelectTrigger>
              <SelectContent>
                {owners.map((o) => (
                  <SelectItem key={o.id} value={String(o.id)}>
                    {o.firstName} {o.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </fieldset>

        {/* Image Section */}
        <fieldset className="space-y-4">
          <Label>Images</Label>
          <div className="flex mt-2 flex-wrap gap-4">
            {vehicle.images?.map((img) => (
              <div key={img} className="relative">
                <img src={img} alt="Vehicle" className="w-24 h-24 object-cover rounded" />
                <button
                  onClick={() => handleImageRemove(img)}
                  className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-2"
                >
                  ×
                </button>
              </div>
            ))}
            {newImages.map((file) => (
              <div key={file.name} className="relative">
                <img src={URL.createObjectURL(file)} alt="New" className="w-24 h-24 object-cover rounded" />
                <button
                  onClick={() => handleImageRemove(file)}
                  className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-1"
                >
                  ×
                </button>
              </div>
            ))}
            <label className="w-24 h-24 flex items-center justify-center border-2 border-dashed border-gray-300 rounded cursor-pointer">
              <span className="text-gray-500">+ Add</span>
              <input type="file" multiple accept="image/*" className="hidden" onChange={handleFileChange} />
            </label>
          </div>
        </fieldset>
      </div>
    </div>
  );
};

export default OwnerVehicleDetails;
