'use client';

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoveLeft } from 'lucide-react';

import { saveVehicleWithImages } from '@/services/vehicleService';
import { getAllOwners } from '@/services/ownerService';
import type { VehicleDto } from '@/types/VehicleDto';
import type { OwnerDto } from '@/types/OwnerDto';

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
import { toast } from "react-hot-toast"

const OwnerCreateVehicle: React.FC = () => {
  const navigate = useNavigate();
  const [owners, setOwners] = useState<OwnerDto[]>([]);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [vehicle, setVehicle] = useState<VehicleDto>({
    id: null,
    brand: '',
    model: '',
    type: '',
    passengers: 0,
    availability: false,
    owner: null,
    imagesPaths: [],
  });

  useEffect(() => {
    (async () => {
      const all = await getAllOwners();
      setOwners(all);
    })();
  }, []);

  const handleChange = <K extends keyof VehicleDto>(field: K, value: VehicleDto[K]) => {
    setVehicle((prev) => ({ ...prev, [field]: value }));
  };

  const handleOwnerChange = (ownerId: number) => {
    const found = owners.find((o) => o.id === ownerId) || null;
    handleChange('owner', found);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setNewImages((prev) => [...prev, ...Array.from(files)]);
    }
  };

  const handleImageRemove = (file: File) => {
    setNewImages((prev) => prev.filter((f) => f !== file));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
        console.log(vehicle);
        console.log(newImages);
        
        
      await saveVehicleWithImages(vehicle, newImages);
      navigate(-1);
      toast.success("Vehicle created successfully")
    } catch (err) {
      console.error('Creation failed', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-[95%] m-6 p-6 bg-white rounded-md border border-gray-300">
      <div className="flex justify-between items-center mb-4">
        <div className="text-3xl text-red-600 font-bold">Add Vehicle</div>
        <div className="flex flex-row gap-4 items-center">
          <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-red-600 text-white">
            {isSubmitting ? 'Saving...' : 'Create'}
          </Button>
          <Button variant="outline" onClick={() => navigate(-1)}>
            <MoveLeft className="w-4 h-4 mr-2" /> Back
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Info Section */}
        <fieldset className="space-y-4">
          <div>
            <Label>Brand</Label>
            <Input className="border border-gray-400 shadow-none" value={vehicle.brand} onChange={(e) => handleChange('brand', e.target.value)} />
          </div>
          <div>
            <Label>Model</Label>
            <Input className="border border-gray-400 shadow-none" value={vehicle.model} onChange={(e) => handleChange('model', e.target.value)} />
          </div>
          <div>
            <Label>Type</Label>
            <Input className="border border-gray-400 shadow-none" value={vehicle.type} onChange={(e) => handleChange('type', e.target.value)} />
          </div>
          <div>
            <Label>Passengers</Label>
            <Input
              className="border border-gray-400 shadow-none"
              type="number"
              value={vehicle.passengers}
              onChange={(e) => handleChange('passengers', Number(e.target.value))}
            />
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Checkbox
              id="availability"
              checked={vehicle.availability}
              onCheckedChange={(val) => handleChange('availability', !!val)}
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
                  <SelectItem className="bg-white" key={o.id} value={String(o.id)}>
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

export default OwnerCreateVehicle;
