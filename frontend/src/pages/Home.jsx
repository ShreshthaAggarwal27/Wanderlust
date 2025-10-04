import React from "react";
import logo from "../assets/images/logo.png"
import mapImage from "../assets/images/map.webp";
// import reminderImage from "../assets/images/reminder.png";
import notesImage from "../assets/images/notes.webp";
import journalImage from "../assets/images/journal.webp";
import notificationImage from "../assets/images/notification.webp";
import analyticsImage from "../assets/images/analytics-2.png";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import useAuthStore from "../store/authStore";

const HeroSection = () => {
  const { isAuthenticated, user } = useAuthStore();
  
  const nameParts = user?.name?.trim().split(" ") || [];
  const firstName = nameParts[0] || "";
  return (
    <div className="relative w-full h-screen bg-white flex flex-col items-center pt-20 p-10 top-20">
    <Navbar username={firstName} />
      {/* Dotted Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:15px_15px]"></div>

      {/* Main Content */}
      <div className="relative z-10 text-center mt-10 max-w-4xl flex flex-col items-center">
        <img src={logo} alt="Logo" className="w-40 mb-4" />
        <h2 className="text-5xl font-bold text-black">Explore, Capture, and Relive</h2>
        <h3 className="text-4xl text-gray-400 mt-3">all in one place</h3>
        <p className="text-gray-700 mt-10">
          Effortlessly map your journeys, document your experiences, and track your travels
        </p>
        <Link to={isAuthenticated? "/dashboard" : "/signup"} className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold mt-6">{isAuthenticated? "Go to your Dashboard": "Get Started"}</Link>
      </div>

      {/* Floating Elements */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute top-10 left-10 transform rotate-[-10deg] shadow-lg p-2 bg-white rounded-lg border border-gray-300 ml-5">
        <img src={mapImage} alt="Map" className="w-42" />
        <p className="text-md text-center font-semibold">Interactive Maps</p>
      </motion.div>

      <motion.div 
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute top-10 right-10 transform rotate-[10deg] shadow-lg p-2 bg-white rounded-lg border border-gray-300 mr-10">
        <img src={notificationImage} alt="Reminders" className="w-30 m-5" />
        <p className="text-md text-center font-semibold">Reminders</p>
      </motion.div>

      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute bottom-40 left-10 transform rotate-[10deg] shadow-lg p-2 bg-white rounded-lg border border-gray-300 ml-5">
        <img src={analyticsImage} alt="Analytics" className="w-40" />
        <p className="text-md text-center font-semibold">Travel Analytics</p>
      </motion.div>

      <motion.div 
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute bottom-40 right-10 transform rotate-[-10deg] shadow-lg p-2 bg-white rounded-lg border border-gray-300 mr-10">
        <img src={journalImage} alt="Journaling" className="w-36 m-3" />
        <p className="text-md text-center font-semibold">Journaling</p>
      </motion.div>
    </div>
  );
};

export default HeroSection;
