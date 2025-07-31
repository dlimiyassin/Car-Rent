import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Phone, Facebook, Instagram, MoveUpRight, MoveRight } from 'lucide-react';
import logo from '../../assets/pictures/logo-white.png';
import pic3 from '../../assets/pictures/contact-1.jpg';
import { useNavigate } from 'react-router-dom';
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, margin: '-100px' });
  const [imageReady, setImageReady] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const img = new window.Image();
    img.onload = () => setImageReady(true);
    img.onerror = () => setImageReady(true);
    img.src = pic3;
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Hero Section */}
      <div className="relative w-full h-72 md:h-96 mb-8" ref={heroRef}>
        {imageReady && (
          <>
            <div className="absolute inset-0 bg-black rounded-3xl opacity-40 z-10" />
            <motion.img
              src={pic3}
              alt="Contact Us"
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
              <div className='font-extrabold text-6xl text-white mt-5'>Contact Us</div><br />
              <div className="rounded-full px-8 py-2 text-white font-semibold text-lg shadow flex items-center gap-2 pointer-events-auto">
                <div onClick={() => { navigate('/') }} className="hover:text-red-600 transition-colors hover:cursor-pointer">Home</div>
                <span className="mx-2">/</span>
                <span className="text-red-600">Contact Us</span>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* Contact Form & Info */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 pb-20 px-4">
        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 50 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-lg p-8 flex flex-col gap-6 border border-gray-100"
          onSubmit={handleSubmit}
        >
          <h2 className="text-3xl font-bold text-black mb-2">Get in Touch</h2>
          <input
            className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Your message..."
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
          />
          <div className="flex flex-row items-center mt-2">
            <motion.button
              className="bg-red-600 px-6 py-3 rounded-3xl shadow text-white font-semibold overflow-hidden hover:cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={submitted}
            >
              {submitted ? 'Sent!' : 'Send Message'}
            </motion.button>
            <motion.span
              className={`rounded-full ${submitted ? 'bg-red-600 text-white' : 'bg-white text-red-600'} p-2 font-bold transition-all duration-300 ease-in-out ml-2`}
              initial={{ x: 0, y: 0 }}
              animate={{ x: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {submitted ? (
                <MoveUpRight className="transition-transform duration-300" />
              ) : (
                <MoveRight className="transition-transform duration-300" />
              )}
            </motion.span>
          </div>
        </motion.form>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gray-50 rounded-3xl shadow-lg p-8 flex flex-col gap-6 border border-gray-100 justify-center"
        >
          <div className="flex flex-col items-center">
            <img src={logo} alt="Logo" className="h-16 mb-4" />
            <p className="text-gray-700 text-center mb-4">Reach out for reservations, questions, or just to say hello. We're here to help you travel California in style!</p>
            <ul className="space-y-4 text-gray-700 w-full">
              <li className="flex items-center gap-3"><Phone /> <span>+212 660 169 575</span></li>
              <li className="flex items-center gap-3"><Mail /> <span>info@marokicars.com</span></li>
              <li className="flex items-start gap-3"><MapPin className="mt-1" /> <span>Los Angeles, 123 Main Street<br />Downtown,<br />California, USA</span></li>
            </ul>
            <div className="flex gap-4 mt-6 text-2xl">
              <a href="#" className="hover:text-blue-500"><Facebook /></a>
              <a href="#" className="hover:text-pink-500"><Instagram /></a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;