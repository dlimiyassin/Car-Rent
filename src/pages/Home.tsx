// src/pages/Home.tsx
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveUpRight , MoveRight  } from 'lucide-react';

import pic1 from '../assets/pictures/pic1.jpg';
import pic2 from '../assets/pictures/pic2.jpg';
import pic3 from '../assets/pictures/pic3.jpg';

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"




const images = [pic1, pic2, pic3];

const Home = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const newSentence = "Experience Unrivaled Luxury on Every Journey.";
  const words = newSentence.split(" ");

  const [but1, setBut1] = useState(false);
  const [but2, setBut2] = useState(false);
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

  // Image switch logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Background with overlay and animation */}
      <div
        className="relative w-full rounded-3xl bg-center bg-cover transition-all duration-1000"
        style={{
          backgroundImage: `url(${images[currentImage]})`,
          height: '600px',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black  rounded-3xl opacity-50 z-10" />

        <div className="relative z-20 flex flex-col items-center justify-center h-full">
        {/* Animated text */}
          <div className="w-[60%] text-white text-7xl font-bold text-center space-x-2 flex flex-wrap justify-center px-4">
            {words.map((word, index) => (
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
      </div>

      {/* Additional content section */}
      <div className="bg-gray-100 py-20">
        <h2 className="text-center text-3xl font-bold">More About Our Services</h2>
        {/* ... */}
      </div>
    </div>
  );
};

export default Home;