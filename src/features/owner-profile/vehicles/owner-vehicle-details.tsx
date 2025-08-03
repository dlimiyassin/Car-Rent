'use client';

import { useParams, useNavigate } from 'react-router-dom';
import { Loader2, MoveLeft } from 'lucide-react';
import React, { useEffect, useState, useCallback } from 'react';

import { getVehicleById, updateVehicleWithImages } from '@/services/vehicleService';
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

const MAX_IMAGE_SIZE_MB = 5;
const MAX_IMAGES = 10;

const OwnerVehicleDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState<VehicleDto | null>(null);
  const [owners, setOwners] = useState<OwnerDto[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [deletedImages, setDeletedImages] = useState<string[]>([]);
  const [imagePreviews, setImagePreviews] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const newPreviews: Record<string, string> = {};

    newImages.forEach((file) => {
      newPreviews[file.name] = URL.createObjectURL(file);
    });

    setImagePreviews(newPreviews);

    return () => {
      Object.values(newPreviews).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [newImages]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [vehicleData, ownersData] = await Promise.all([
          getVehicleById(Number(id)),
          getAllOwners(),
        ]);
        setVehicle(vehicleData);
        setOwners(ownersData);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to load vehicle data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleInfoChange = useCallback(<K extends keyof VehicleDto>(
    field: K,
    value: VehicleDto[K]
  ) => {
    setVehicle((prev) => (prev ? { ...prev, [field]: value } : null));
  }, []);

  const handleOwnerChange = useCallback((ownerId: number) => {
    const found = owners.find((o) => o.id === ownerId) || null;
    handleInfoChange('owner', found);
  }, [owners, handleInfoChange]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);
    const validFiles: File[] = [];
    let hasError = false;

    // Check total image count
    const totalImages = (vehicle?.imagesPaths?.length || 0) + newImages.length + files.length;
    if (totalImages > MAX_IMAGES) {
      toast.error(`Maximum ${MAX_IMAGES} images allowed`);
      return;
    }

    files.forEach((file) => {
      if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
        toast.error(`Image ${file.name} exceeds ${MAX_IMAGE_SIZE_MB}MB limit`);
        hasError = true;
        return;
      }
      if (!file.type.startsWith('image/')) {
        toast.error(`File ${file.name} is not an image`);
        hasError = true;
        return;
      }
      validFiles.push(file);
    });

    if (hasError && validFiles.length === 0) return;

    setNewImages((prev) => [...prev, ...validFiles]);
    if (validFiles.length > 0) {
      toast.success(`Added ${validFiles.length} image(s)`);
    }
  };

  const handleImageRemove = useCallback((img: string | File) => {
    if (typeof img === 'string') {
      setDeletedImages((prev) => [...prev, img]);
      setVehicle((prev) =>
        prev ? { ...prev, imagesPaths: prev.imagesPaths.filter((i) => i !== img) } : null
      );
      toast.success('Image marked for deletion');
    } else {
      setNewImages((prev) => prev.filter((f) => f !== img));
      toast.success('Upload canceled');
    }
  }, []);

  const handleSubmit = async () => {
    if (!vehicle || vehicle.id == null) return;
    
    setIsSubmitting(true);
    try {
      await updateVehicleWithImages(vehicle, newImages, deletedImages);
      toast.success('Vehicle updated successfully');
      navigate(-1);
    } catch (err) {
      console.error('Update failed', err);
      toast.error('Failed to update vehicle');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-12 w-12 animate-spin text-red-600" />
          </div>
    );
  }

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
      <div className="flex justify-between items-center mb-4">
        <div className="text-3xl text-red-600 font-bold">Edit Vehicle</div>
        <div className="flex flex-row gap-4 items-center">
          <Button 
            onClick={handleSubmit} 
            disabled={isSubmitting} 
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button variant="outline" onClick={() => navigate(-1)}>
            <MoveLeft className="w-4 h-4 mr-2" /> Back
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Info */}
        <fieldset className="space-y-4">
          <div>
            <Label>Brand</Label>
            <Input 
              className="border border-gray-400 shadow-none" 
              value={vehicle.brand} 
              onChange={(e) => handleInfoChange('brand', e.target.value)} 
            />
          </div>
          <div>
            <Label>Model</Label>
            <Input 
              className="border border-gray-400 shadow-none" 
              value={vehicle.model} 
              onChange={(e) => handleInfoChange('model', e.target.value)} 
            />
          </div>
          <div>
            <Label>Type</Label>
            <Input 
              className="border border-gray-400 shadow-none" 
              value={vehicle.type} 
              onChange={(e) => handleInfoChange('type', e.target.value)} 
            />
          </div>
          <div>
            <Label>Passengers</Label>
            <Input 
              className="border border-gray-400 shadow-none" 
              type="number" 
              min="1"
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
          <div className="flex flex-wrap gap-4 mt-2">
            {vehicle.imagesPaths?.map((img) => (
              <div key={img} className="relative group">
                <img 
                  src={`http://localhost:8085/api/files/get-image?path=${img}`} 
                  alt="Vehicle" 
                  className="w-24 h-24 object-cover rounded border border-gray-200"
                  
                />
                <button 
                  onClick={() => handleImageRemove(img)} 
                  className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Remove image"
                >
                  ×
                </button>
              </div>
            ))}

            {newImages.map((file) => (
              <div key={file.name} className="relative group">
                <img 
                  src={imagePreviews[file.name]} 
                  alt="New vehicle" 
                  className="w-24 h-24 object-cover rounded border border-gray-200" 
                />
                <button 
                  onClick={() => handleImageRemove(file)} 
                  className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Cancel upload"
                >
                  ×
                </button>
              </div>
            ))}

            {(vehicle.imagesPaths?.length || 0) + newImages.length < MAX_IMAGES && (
              <label className="w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded cursor-pointer hover:border-gray-400 transition-colors">
                <span className="text-gray-500 text-2xl">+</span>
                <span className="text-gray-500 text-xs text-center">Add Image</span>
                <input 
                  type="file" 
                  multiple 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleFileChange} 
                />
              </label>
            )}
          </div>
          <p className="text-sm text-gray-500">
            {`${(vehicle.imagesPaths?.length || 0) + newImages.length}/${MAX_IMAGES} images (Max ${MAX_IMAGE_SIZE_MB}MB each)`}
          </p>
        </fieldset>
      </div>
    </div>
  );
};

export default OwnerVehicleDetails;