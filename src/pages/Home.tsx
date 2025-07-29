// src/pages/Home.tsx
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { MoveUpRight , MoveRight, CircleDashed } from 'lucide-react';
import carDefaultImage from '../assets/pictures/car.jpg';
import pic1 from '../assets/pictures/pic1.jpg';
import pic2 from '../assets/pictures/pic2.jpg';
import pic3 from '../assets/pictures/pic3.jpg';
import svg1 from '../assets/svg/car-svgrepo-com.svg'
import svg2 from '../assets/svg/order-1-svgrepo-com.svg'
import logo from '../assets/pictures/logo-white.png';
import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {  Popover, PopoverContent, PopoverTrigger,} from "@/components/ui/popover"
import { AnimatedTitle } from "../components/AnimatedTitle";
import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Facebook, Instagram } from 'lucide-react';


const images = [pic1, pic2, pic3];

function preloadImages(imageArray: string[], callback: () => void) {
  let loaded = 0;
  imageArray.forEach((src) => {
    const img = new window.Image();
    img.onload = () => {
      loaded++;
      if (loaded === imageArray.length) callback();
    };
    img.onerror = () => {
      loaded++;
      if (loaded === imageArray.length) callback();
    };
    img.src = src;
  });
}

const HERO_SENTENCE = "Experience Unrivaled Luxury on Every Journey.";
const HERO_WORDS = HERO_SENTENCE.split(" ");

const MAIN_TITLE = "Ride With Maroki Rider – Feel the Spirit of Morocco";
const MAIN_TITLE_WORDS = MAIN_TITLE.split(" ");

const SERVICES_TITLE = "Our Services";
const SERVICES_TITLE_WORDS = SERVICES_TITLE.split(" ");

const SERVICES_SUBTITLE = "Explore our wide range of rental services";
const SERVICES_SUBTITLE_WORDS = SERVICES_SUBTITLE.split(" ");

const FOOTER_TEXT =
  "Offering luxury and affordable car rental services in Morocco—with fast delivery and airport pickup from Casablanca, Marrakech, and beyond.";

const Home = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [imagesReady, setImagesReady] = useState(false);
  const [but1, setBut1] = useState(false);
  const [but2, setBut2] = useState(false);
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [but3, setBut3] = useState(false);
  const [but4, setBut4] = useState(false);

  const cars = [
  {
    category: "Economic Car",
    name: "Dacia Stepway",
    image: '/assets/pictures/car3.jpg',
    availability: 'Available',
    passengers: 5,
  },
  {
    category: "Sport Car",
    name: "Kia Sportage",
    image: '/assets/pictures/pic2.jpg',
    availability: 'Not Available',
    passengers: 5,
  },
  {
    category: "Sport Car",
    name: "Q3 S-Line 2025",
    image: '/assets/pictures/pic1.jpg',
    availability: 'Available',
    passengers: 5,
  },
];


  const features = [
    {
      title: "Luxury Cars",
      description: "Experience the finest selection of luxury vehicles.",
      svg: svg1,
    },
    {
      title: "Affordable Rates",
      description: "Competitive pricing without compromising quality.",
      svg: svg2,
    },
  ]

  const services = [
    {
      title: "Car Rental With Driver",
      description: "Enhance your rental experience with additional options.",
    },
    {
      title: "Business Car Rental",
      description: "Enhance your rental experience with additional options.",
    },
    {
      title: "Airport Transfer",
      description: "Enhance your rental experience with additional options.",
    },
    {
      title: "Chauffeur Services",
      description: "Enhance your rental experience with additional options.",
    },
  ];

  // Preload images
  useEffect(() => {
    preloadImages(images, () => setImagesReady(true));
  }, []);

  // Image switch logic
  useEffect(() => {
    if (!imagesReady) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [imagesReady]);

  // Refs for in-view animations
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const footerRef = useRef(null);
  const ref = useRef(null);

  const inView = useInView(ref, { once: true });
  const heroInView = useInView(heroRef, { once: true, margin: '-100px' });
  const aboutInView = useInView(aboutRef, { once: true, margin: '-100px' });
  const servicesInView = useInView(servicesRef, { once: true, margin: '-100px' });
  const footerInView = useInView(footerRef, { once: true, margin: '-100px' });

  return (
    <div>
      {/* Background with overlay and animation */}
      <motion.div
        ref={heroRef}
        initial={{ opacity: 0, y: 50 }}
        animate={heroInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative w-full rounded-3xl bg-center bg-cover overflow-hidden transition-all duration-1000"
        style={{ height: '600px' }}
      >
        {/* Crossfade Images */}
        <AnimatePresence initial={false}>
          {imagesReady && (
            <motion.img
              key={currentImage}
              src={images[currentImage]}
              alt="background"
              className="absolute inset-0 w-full h-full object-cover rounded-3xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              style={{ zIndex: 1 }}
            />
          )}
        </AnimatePresence>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black rounded-3xl opacity-50 z-10" />
        <div className="relative z-20 flex flex-col items-center justify-center h-full">
        {/* Animated text */}
          <div className="w-[60%] text-white text-7xl font-bold text-center space-x-2 flex flex-wrap justify-center px-4">
            {HERO_WORDS.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block whitespace-nowrap"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.3 }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 mt-10 z-20">
            <div
              className="flex flex-row items-center"
              onMouseEnter={() => setBut1(false)}
              onMouseLeave={() => setBut1(true)}
            >
              <motion.button
                className="bg-white px-4 py-2 rounded-3xl shadow text-black font-semibold overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Now
              </motion.button>

              <motion.span
                className={`rounded-full ${but1? 'bg-white  text-black' : 'bg-black text-white'} p-2  font-bold transition-all duration-300 ease-in-out ml-2`}
                initial={{ x: 0, y: 0 }}
                animate={{ x: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {but1 ? (
                  <MoveUpRight className="transition-transform duration-300" />
                ) : (
                  <MoveRight className="transition-transform duration-300" />
                )}
              </motion.span>
            </div>

            <div
              className="flex flex-row items-center"
              onMouseEnter={() => setBut2(false)}
              onMouseLeave={() => setBut2(true)}
            >
              <motion.button
                className="bg-white px-4 py-2 rounded-3xl shadow text-black font-semibold overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
              </motion.button>

              <motion.span
                className={`rounded-full ${but2? 'bg-white  text-black' : 'bg-black text-white'} p-2  font-bold transition-all duration-300 ease-in-out ml-2`}
                initial={{ x: 0, y: 0 }}
                animate={{ x: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {but2 ? (
                  <MoveUpRight className="transition-transform duration-300" />
                ) : (
                  <MoveRight className="transition-transform duration-300" />
                )}
              </motion.span>
            </div>


          </div>

          {/* Inputs - Replicating the provided image */}
          <div className="bg-white text-black rounded-xl p-4 text-center mt-10 w-[90%] flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex-1 w-full md:w-auto border-r border-gray-300">
              <p className="text-gray-700 text-left mb-1 text-sm font-bold">Need a Drive With a Luxury Car ?</p>
            </div>
            <div className="flex-1 w-full md:w-auto border-r border-gray-300">
              <p className="text-gray-700 text-left mb-1 text-sm font-bold">Full Name</p>
              <input type="text" placeholder="Enter Full Name" className="w-full focus:outline-none" />
            </div>
            <div className="flex-1 w-full md:w-auto border-r border-gray-300">
              <p className="text-gray-700 text-left mb-1 text-sm font-bold">Mobile No</p>
              <input type="text" placeholder="Enter Phone no." className="w-full focus:outline-none" />
            </div>
            <div className="flex-1 w-full md:w-auto border-r border-gray-300">
              <p className="text-gray-700 text-left mb-1 text-sm font-bold">Pickup Location</p>
              <input type="text" placeholder="Enter Location" className="w-full focus:outline-none" />
            </div>
            <div className="flex-1 w-full md:w-auto border-r border-gray-300 flex items-end">
                <div className="flex gap-4">
                  <div className="flex flex-col gap-3">
                    <Label htmlFor="date-picker" className="px-1">
                      Date
                    </Label>
                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          id="date-picker"
                          className="w-32 justify-between font-normal"
                        >
                          {date ? date.toLocaleDateString() : "Select date"}
                          <ChevronDownIcon />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-60 h-[80%] bg-white overflow-hidden p-0" align="start">
                        <Calendar
                        className="w-full"
                          mode="single"
                          selected={date}
                          captionLayout="dropdown"
                          onSelect={(date) => {
                            setDate(date)
                            setOpen(false)
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Label htmlFor="time-picker" className="px-1">
                      Time
                    </Label>
                    <Input
                      type="time"
                      id="time-picker"
                      step="1"
                      defaultValue="10:30:00"
                      className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                    />
                  </div>
                    

              </div>
              <button className="bg-red-600 text-white px-6 py-3 rounded-md ml-4 hover:bg-red-700 transition-colors">Send</button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Additional content section */}
      <motion.div
        ref={aboutRef}
        initial={{ opacity: 0, y: 50 }}
        animate={aboutInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="bg-gray-100 py-0"
      >
          {/* Rolling belt (marquee) */}
          <div className="w-full bg-black border-y-4 border-y-red-600 overflow-hidden">
            <div
              className="flex items-center gap-8 whitespace-nowrap bg-gradient-to-r from-black via-zinc-900 to-black text-white animate-marquee"
              style={{ animation: 'marquee 15s linear infinite 3s' }}
              aria-hidden="true"
            >
              {[...Array(2)].map((_, j) => (
                <React.Fragment key={j}>
                  {Array(4).fill(0).map((_, i) => (
                    <span key={i + j * 4} className="flex items-center gap-8 text-2xl md:text-3xl font-bold">
                      <span>Elite Ride</span>
                      <CircleDashed className="w-6 h-6 text-red-600 mx-2" />
                      <span>Luxury</span>
                      <CircleDashed className="w-6 h-6 text-red-600 mx-2" />
                      <span>Comfort</span>
                      <CircleDashed className="w-6 h-6 text-red-600 mx-2" />
                    </span>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
      </motion.div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center p-6 md:p-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={aboutInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-[60px] overflow-hidden shadow-lg"
        >
          <img src={pic1} alt="Maroki Rider" className="w-full object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={aboutInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6"
        >
          <span className="text-sm font-medium text-red-500">* About Us</span>
          <AnimatedTitle text={MAIN_TITLE} />
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: aboutInView ? MAIN_TITLE_WORDS.length * 0.15 + 0.2 : 0, duration: 0.3 }}
            className="text-gray-600"
          >
            Welcome to <strong>Maroki Cars</strong> – where my lifelong obsession...
          </motion.p>
          {features.map((elm, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={aboutInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: aboutInView ? MAIN_TITLE_WORDS.length * 0.15 + 0.3 + idx * 0.2 : 0, duration: 0.3 }}
              className="flex items-start gap-4"
            >
              <img src={elm?.svg} alt="Description" className='h-8 w-8' />
              <div>
                <h3 className="font-semibold">{elm?.title}</h3>
                <p className="text-gray-500 text-sm">{elm?.description}</p>
              </div>
            </motion.div>
          ))}
          <div
            className="flex flex-row items-center"
            onMouseEnter={() => setBut4(false)}
            onMouseLeave={() => setBut4(true)}
          >
            <motion.button
              className="bg-red-600 px-4 py-2 rounded-3xl shadow text-white font-semibold overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us
            </motion.button>
            <motion.span
              className={`rounded-full ${but4 ? "bg-red-600 text-white" : "bg-white text-red-600"} p-2 font-bold transition-all duration-300 ease-in-out ml-2`}
              initial={{ x: 0, y: 0 }}
              animate={{ x: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {but4 ? (
                <MoveUpRight className="transition-transform duration-300" />
              ) : (
                <MoveRight className="transition-transform duration-300" />
              )}
            </motion.span>
          </div>
        </motion.div>
    </div>


      <motion.div
        ref={servicesRef}
        initial={{ opacity: 0, y: 50 }}
        animate={servicesInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
      <div className="max-w-7xl mx-auto">
        {/* Animated Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            {SERVICES_TITLE_WORDS.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block mr-2 whitespace-nowrap"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <p className="text-lg text-gray-600">
            {SERVICES_SUBTITLE_WORDS.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: SERVICES_TITLE_WORDS.length * 0.1 + index * 0.05,
                  type: "spring",
                  stiffness: 100,
                }}
              >
                {word}{" "}
              </motion.span>
            ))}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
              initial={{ y: 50, opacity: 0 }}
              animate={servicesInView ? { y: 0, opacity: 1 } : {}}
              transition={{
                delay: servicesInView ? SERVICES_TITLE_WORDS.length * 0.1 + SERVICES_SUBTITLE_WORDS.length * 0.05 + index * 0.1 : 0,
                type: "spring",
                stiffness: 100,
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
                <motion.div
                  className="mt-4"
                  initial={{ width: 0 }}
                  animate={{
                    width: hoveredIndex === index ? "100%" : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="h-1 bg-red-500 rounded-full" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Text */}
        <motion.p
          ref={footerRef}
          className="text-center text-gray-700 mb-8 max-w-3xl mx-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={footerInView ? { y: 0, opacity: 1 } : {}}
          transition={{
            delay: footerInView ? SERVICES_TITLE_WORDS.length * 0.1 + SERVICES_SUBTITLE_WORDS.length * 0.05 : 0,
            duration: 0.5,
          }}
        >
          {FOOTER_TEXT}
        </motion.p>

        {/* Contact Button */}
        <motion.div
          className="flex justify-center"
          initial={{ y: 20, opacity: 0 }}
          animate={footerInView ? { y: 0, opacity: 1 } : {}}
          transition={{
            delay: footerInView ? SERVICES_TITLE_WORDS.length * 0.1 + SERVICES_SUBTITLE_WORDS.length * 0.05 : 0,
            duration: 0.5,
          }}
        >
          <div
            className="flex flex-row items-center"
            onMouseEnter={() => setBut3(false)}
            onMouseLeave={() => setBut3(true)}
          >
            <motion.button
              className="bg-red-600 px-6 py-3 rounded-3xl shadow text-white font-semibold overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contacts Us For More Infos
            </motion.button>

            <motion.span
              className={`rounded-full ${
                but3 ? "bg-red-600 text-white" : "bg-white text-red-600"
              } p-2 font-bold transition-all duration-300 ease-in-out ml-2`}
              initial={{ x: 0, y: 0 }}
              animate={{ x: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {but3 ? (
                <MoveUpRight className="transition-transform duration-300" />
              ) : (
                <MoveRight className="transition-transform duration-300" />
              )}
            </motion.span>
          </div>
        </motion.div>
      </div>
    </motion.div>

    {/* Our Fleets Section */}
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="bg-white py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-red-500 font-semibold">* Our Fleets</span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mt-2">
            Explore our perfect and <br /> extensive fleet
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col"
              initial={{ y: 50, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: inView ? index * 0.15 : 0, duration: 0.6, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.03, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
            >
              <img
                src={carDefaultImage}
                alt={car.name}
                className="w-full h-48 object-cover rounded-t-xl"
                style={{ background: '#f3f4f6' }}
              />
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600 font-semibold mb-2">
                  {car.category}
                </span>
                <h3 className="font-bold text-lg text-black mb-2">{car.name}</h3>
                <div className="flex justify-between text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1">
                    <span role="img" aria-label="availability">{car.availability === 'Available' ? '✅' : '❌'}</span>
                    {car.availability}
                  </span>
                  <span className="flex items-center gap-1">
                    <span role="img" aria-label="passengers">👥</span>
                    {car.passengers} Passengers
                  </span>
                </div>
                <div className="flex justify-end mt-auto">
                  <button className="text-red-600 hover:text-red-800 transition-transform hover:scale-110 flex items-center gap-1 font-semibold">
                    <span>Details</span>
                    <MoveUpRight />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>

        <footer className="bg-black text-white px-6 py-12 relative rounded-t-[3rem]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Description */}
        <div>
          <img
            src={logo}
            alt="MarokiCars Logo"
            className="h-16 mb-4"
          />
          <p className="text-gray-300">
            reserve your ride with Maroki Cars and hit the road today.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="/about" className="hover:text-white">About Us</a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Services</h4>
          <ul className="space-y-2 text-gray-300">
            <li>Casablanca Airport</li>
            <li>Marrakech Airport</li>
            <li>Rabat Airport</li>
            <li>Agadir Airport</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Contact Links</h4>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} />
              +212 660 169 575
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} />
              info@marokicars.com
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-1" />
              Casablanca, 2 Rue Mokallad<br />
              Al aakili bourgogne,<br />
              Casablanca Maroc
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-gray-500">
          © 2025 MarokiCars. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 mt-4 md:mt-0 text-white text-lg">
          <a href="#" className="hover:text-blue-500">
            <Facebook />
          </a>
          <a href="#" className="hover:text-pink-500">
            <Instagram />
          </a>
        </div>
      </div>
    </footer>
    <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }`}
    </style>
  </div>
);}

export default Home;