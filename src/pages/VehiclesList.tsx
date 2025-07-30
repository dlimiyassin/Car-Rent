import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { MoveUpRight, MoveRight, Users, CheckCircle2, XCircle } from 'lucide-react';
import carDefaultImage from '../assets/pictures/cars/car-1.jpg';
import pic2 from '../assets/pictures/pic2.jpg';
import { useNavigate } from 'react-router-dom';
//import type { VehicleDto } from '@/entities';
//import { getAllVehicles } from '@/services/vehicleService';
//import type VehicleList from './VehicleList';

const cars = [
  {
    category: 'Economic Car',
    name: 'Dacia Stepway',
    image: carDefaultImage,
    availability: 'Available',
    passengers: 5,
  },
  {
    category: 'Sport Car',
    name: 'Kia Sportage',
    image: carDefaultImage,
    availability: 'Not Available',
    passengers: 5,
  },
  {
    category: 'Sport Car',
    name: 'Q3 S-Line 2025',
    image: carDefaultImage,
    availability: 'Available',
    passengers: 5,
  },
];

const VehiclesList = () => {
  //const [vehicles, setVehicles] = useState<VehicleDto[]>([]);
  //const [loading, setLoading] = useState(true);
  //const [error, setError] = useState<string | null>(null);
//
  //useEffect(() => {
  //  getAllVehicles()
  //    .then(res => setVehicles(res.data))
  //    .catch(() => setError('Failed to load vehicles.'))
  //    .finally(() => setLoading(false));
  //}, []);
  const navigate = useNavigate();
  const topRef = useRef(null);
  const cardsRef = useRef(null);
  const topInView = useInView(topRef, { once: true, margin: '-100px' });
  const cardsInView = useInView(cardsRef, { once: true, margin: '-100px' });

  // Preload pic2 before showing animation
  const [imageReady, setImageReady] = useState(false);
  useEffect(() => {
    const img = new window.Image();
    img.onload = () => setImageReady(true);
    img.onerror = () => setImageReady(true);
    img.src = pic2;
  }, []);

  const [cardButtonHover, setCardButtonHover] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Top image and breadcrumb */}
      <div className="relative w-full h-72 md:h-96 mb-8" ref={topRef}>
        {imageReady && (
          <>
            <div className="absolute inset-0 bg-black rounded-3xl opacity-30 z-10" />
            <motion.img
              src={pic2}
              alt="Our Fleet"
              className="w-full h-full object-cover rounded-3xl shadow-lg border-4 border-white"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={topInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1 }}
              style={{ maxHeight: '380px' }}
              loading="eager"
            />
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20"
              initial={{ opacity: 0, y: 20 }}
              animate={topInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className='font-extrabold text-6xl text-white mt-5'>Our Fleet</div><br />
              <div className="rounded-full px-8 py-2 text-white font-semibold text-lg shadow flex items-center gap-2 pointer-events-auto">
                <div onClick={()=> {navigate('/')}}  className="hover:text-red-600 transition-colors hover:cursor-pointer">Home</div>
                <span className="mx-2">/</span>
                <span className="text-red-600">Our Fleet</span>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* Car cards */}
      <motion.div
        ref={cardsRef}
        initial="hidden"
        animate={topInView && cardsInView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: 0.5, // delay cards after hero
              staggerChildren: 0.15,
            },
          }}}
        className="max-w-7xl pt-10 mx-auto px-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-40">
          {cars.map((car, index) => (
            <motion.div
              key={index}
              className="bg-white p-2 rounded-xl shadow-lg overflow-hidden border-2 border-gray-100 flex flex-col hover:cursor-pointer"
              variants={{
                hidden: { y: 50, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.6, type: 'spring', stiffness: 100 } },
              }}
              whileHover={{ scale: 1.03, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
                                  onMouseEnter={() => setCardButtonHover(index)}
                                  onMouseLeave={() => setCardButtonHover(null)}
            >
              <img
                src={car.image || carDefaultImage}
                alt={car.name}
                className="w-full h-48 object-cover rounded-t-xl"
                style={{ background: '#f3f4f6' }}
                onError={e => (e.currentTarget.src = carDefaultImage)}
              />
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs w-fit bg-gray-100 px-3 py-1 rounded-full text-gray-600 font-semibold mb-2">
                  {car.category}
                </span>
                <h3 className="font-bold text-lg text-black mb-2">{car.name}</h3>
                <div className="flex justify-between text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1">
                    {car.availability === 'Available' ? (
                      <CheckCircle2 className="text-green-500 w-4 h-4" aria-label="available" />
                    ) : (
                      <XCircle className="text-red-500 w-4 h-4" aria-label="not available" />
                    )}
                    {car.availability}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" aria-label="passengers" />
                    {car.passengers} Passengers
                  </span>
                </div>
                <div className="flex justify-end mt-auto">
                  <div className="flex flex-row items-center" >
                    <motion.span
                      className={`rounded-full ${cardButtonHover === index ? 'bg-red-600 text-white' : 'bg-white text-red-600'} p-2 font-bold transition-all duration-300 ease-in-out ml-2`}
                      initial={{ x: 0, y: 0 }}
                      animate={{ x: 0, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {cardButtonHover === index ? (
                        <MoveUpRight className="transition-transform duration-300" />
                      ) : (
                        <MoveRight className="transition-transform duration-300" />
                      )}
                    </motion.span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default VehiclesList;
