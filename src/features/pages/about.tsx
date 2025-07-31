import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import pic1 from '../../assets/pictures/about-2.jpg';
import pic2 from '../../assets/pictures/about-1.jpg';
import svg1 from '../../assets/svg/car-svgrepo-com.svg';
import svg2 from '../../assets/svg/order-1-svgrepo-com.svg';
import svg3 from '../../assets/svg/healtcare-stroke-rounded.svg';
import { MoveRight } from 'lucide-react';

const features = [
  {
    title: 'Diverse Fleet',
    description: 'Choose from economy, luxury, and SUVs for every journey.',
    svg: svg1,
  },
  {
    title: 'Easy Booking',
    description: 'Seamless online reservation and instant confirmation.',
    svg: svg2,
  },
  {
    title: 'Customer Care',
    description: '24/7 support and personalized service for your peace of mind.',
    svg: svg3,
  },
];

const About = () => {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, margin: '-100px' });
  const featuresRef = useRef(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: '-100px' });
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    const img = new window.Image();
    img.onload = () => setImageReady(true);
    img.onerror = () => setImageReady(true);
    img.src = pic2;
  }, []);

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Hero Section */}
      <div className="relative w-full h-72 md:h-96 mb-8" ref={heroRef}>
        {imageReady && (
          <>
            <div className="absolute inset-0 bg-black rounded-3xl opacity-40 z-10" />
            <motion.img
              src={pic2}
              alt="About Us"
              className="w-full h-full object-cover rounded-3xl shadow-lg border-4 border-white"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={heroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1 }}
              style={{ maxHeight: '380px' }}
              loading="eager"
            />
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className='font-extrabold text-6xl text-white mt-5'>About Us</div><br />
              <div className="rounded-full px-8 py-2 text-white font-semibold text-lg shadow flex items-center gap-2 pointer-events-auto">
                <span className="text-red-600">Elite Ride - Your Journey, Our Passion</span>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* About Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4 items-center mb-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={heroInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-[60px] overflow-hidden shadow-lg"
        >
          <img src={pic1} alt="Elite Ride" className="w-full object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={heroInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6"
        >
          <span className="text-sm font-medium text-red-500">* Who We Are</span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mt-2">Driven by Excellence, Trusted by Travelers</h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.3 }}
            className="text-gray-600"
          >
            Elite Ride is dedicated to providing seamless, luxurious, and reliable chauffeured transport services. Our diverse fleet, easy booking, and customer-first approach make us the top choice for travelers and locals in California. Whether you need a ride for business, leisure, or special occasions, we have you covered.
          </motion.p>
          <div className="flex flex-row items-center mt-4">
            <motion.button
              className="bg-red-600 px-4 py-2 rounded-3xl shadow text-white font-semibold overflow-hidden hover:cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us
            </motion.button>
            <motion.span
              className="rounded-full bg-white text-red-600 p-2 font-bold transition-all duration-300 ease-in-out ml-2"
              initial={{ x: 0, y: 0 }}
              animate={{ x: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <MoveRight className="transition-transform duration-300" />
            </motion.span>
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <motion.div
        ref={featuresRef}
        initial={{ opacity: 0, y: 50 }}
        animate={featuresInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-black mt-2">Why Choose Elite Ride?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                className="bg-gray-50 rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col items-center p-8"
                initial={{ y: 50, opacity: 0 }}
                animate={featuresInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: featuresInView ? idx * 0.15 : 0, duration: 0.6, type: 'spring', stiffness: 100 }}
              >
                <img src={feature.svg} alt={feature.title} className="h-12 w-12 mb-4" />
                <h3 className="font-semibold text-xl mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

    </div>
  );
};

export default About;