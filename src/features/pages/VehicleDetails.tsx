import { useParams, useNavigate } from 'react-router-dom';
import { Users, MoveLeft, ArrowUpRight, Car, Clock, Settings } from 'lucide-react';
import car1 from '../../assets/pictures/cars/car-1.jpg';
import car2 from '../../assets/pictures/cars/car-3.jpg';
import car3 from '../../assets/pictures/cars/car-5.jpeg';
import type { VehicleDto } from '@/types/VehicleDto';
import { useEffect, useRef, useState } from 'react';
import { useInView, motion } from 'framer-motion';
import pic from '../../assets/pictures/cars/cars.jpg';
const cars: VehicleDto[] = [
  {
    id: 1,
    brand: 'Mercedes',
    model: '2024',
    type: 'Sport',
    owner: null,
    reservations: [],
    images: [car1,car2],
    availability: true,
    passengers: 5,
  },
  {
    id: 2,
    brand: 'Cadillac',
    model: 'Escalade 2024',
    type: 'Luxury SUV',
    owner: null,
    reservations: [],
    images: [car2],
    availability: true,
    passengers: 7,
  },
  {
    id: 3,
    brand: 'BMW',
    model: 'M5 2024',
    type: 'Sport Sedan',
    owner: null,
    reservations: [],
    images: [car3],
    availability: false,
    passengers: 5,
  },
];

const VehicleDetails = () => {
  const { id } = useParams<{ id: string }>();
  const vehicle = cars.find((c) => c.id === Number(id));
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, margin: '-100px' });
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    const img = new window.Image();
    img.onload = () => setImageReady(true);
    img.onerror = () => setImageReady(true);
    img.src = pic;
  }, []);

  if (!vehicle) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Vehicle Not Found</h2>
        <button onClick={() => navigate(-1)} className="bg-red-600 text-white px-4 py-2 rounded-md mt-4 flex items-center gap-2 mx-auto hover:cursor-pointer">
          <MoveLeft className="w-4 h-4" /> Go Back
        </button>
      </div>
    );
  }

  

  return (
    <div className="min-h-screen bg-white pb-16">

      {/* Hero Section */}
      <div className="relative w-full h-72 md:h-96 mb-8" ref={heroRef}>
        {imageReady && (
          <>
            <div className="absolute inset-0 bg-black rounded-3xl opacity-40 z-10" />
            <motion.img
              src={pic}
              alt="Contact Us"
              className="w-full h-full object-cover rounded-3xl shadow-lg border-4 border-white"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={heroInView ? { opacity: 1, scale: 1 } : {} }
              transition={{ duration: 1 }}
              style={{ maxHeight: '380px' }}
              loading="eager"
            />
            {/* Animated overlay gradient */}
            <motion.div
              className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-red-600/30 via-black/10 to-orange-400/20 z-20 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={heroInView ? { opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.2 }}
            />
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-30"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className='font-extrabold text-6xl text-white mt-5'>{vehicle.brand}</div><br />
              <div className="rounded-full px-8 py-2 text-white font-semibold text-lg shadow flex items-center gap-2 pointer-events-auto">
                <div onClick={() => { navigate('/') }} className="hover:text-red-600 transition-colors hover:cursor-pointer">Home</div>
                <span className="mx-2">/</span>
                <span onClick={() => { navigate('/vehicles') }} className="text-white-600 hover:cursor-pointer">Our Fleet</span>
                <span className="mx-2">/</span>
                <span className="text-red-600">{vehicle.brand} {vehicle.model}</span>
              </div>
            </motion.div>
          </>
        )}
      </div>

      <div className="h-80 w-[70%] gap-8 flex flex-col md:flex-row bg-white overflow-hidden mx-auto">
      <div className="bg-orange-50 p-6 flex flex-col justify-between w-full md:w-1/3 rounded-3xl">
        <div className="space-y-4 text-gray-700 text-sm">
          <div className="flex items-center gap-2">
            <Car className="w-5 h-5" /> <span>Brand</span> <span className="ml-auto font-semibold">{vehicle.brand}</span>
          </div>
          <div className="flex items-center gap-2">
            <Car className="w-5 h-5" /> <span>Model</span> <span className="ml-auto font-semibold">{vehicle.model}</span>
          </div>
          <div className="flex items-center gap-2">
            <Car className="w-5 h-5" /> <span>Type</span> <span className="ml-auto font-semibold">{vehicle.type}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5" /> <span>Passengers</span> <span className="ml-auto font-semibold">{vehicle.passengers}</span>
          </div>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5" /> <span>Transmission</span> <span className="ml-auto font-semibold">Auto</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" /> <span>Status</span> <span className="ml-auto font-semibold">{vehicle.availability ? 'Available' : 'Occupied'}</span>
          </div>
        </div>

        <div className="flex items-center justify-end pt-6">
          <button className="bg-red-600 hover:cursor-pointer font-bold text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-orange-600">
            Book Now <ArrowUpRight className="w-4 font-bold h-4" />
          </button>

        </div>
      </div>

      <div className="w-full md:w-2/3 rounded-3xl relative">
        <img
          src={vehicle.images[currentIndex]}
          alt={`${vehicle.brand} ${vehicle.model}`}
          className="w-full h-full object-cover rounded-3xl transition-transform duration-300"
        />
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
          {vehicle.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full ${index === currentIndex ? 'bg-white' : 'bg-white/40'} transition hover:cursor-pointer`}
            />
          ))}
        </div>
      </div>
    </div>
    </div>
  );
};

export default VehicleDetails;