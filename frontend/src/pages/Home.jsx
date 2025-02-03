import React from "react";
import logo from "../assets/images/logo.png"
import mapImage from "../assets/images/map.webp";
// import reminderImage from "../assets/images/reminder.png";
import notesImage from "../assets/images/notes.webp";
import journalImage from "../assets/images/journal.webp";
import notificationImage from "../assets/images/notification.webp";

const HeroSection = () => {
  return (
    <div className="relative w-full h-screen bg-white flex flex-col items-center pt-20 p-10 top-20">
      {/* Dotted Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:15px_15px]"></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 z-20 flex justify-between items-center w-full px-10 py-4 bg-white shadow-md">
      <h1 className="text-2xl font-bold flex items-center wanderlust-font">
        <img src={logo} alt="Logo" className="w-15 mr-2" /> WanderLust
      </h1>

        <div className="flex gap-6 text-lg">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Features</a>
          <a href="#" className="hover:underline">About</a>
          <a href="#" className="hover:underline">Contact Us</a>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold">Login</button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 text-center mt-20 max-w-4xl flex flex-col items-center">
        <img src={logo} alt="Logo" className="w-40 mb-4" /> 
        <h2 className="text-5xl font-bold text-black">Explore, Capture, and Relive</h2>
        <h3 className="text-4xl text-gray-400 mt-3">all in one place</h3>
        <p className="text-gray-700 mt-10">Effortlessly map your journeys, document your experiences, and track your travels</p>
        <button className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold mt-6">Get Started</button>
      </div>


      {/* Floating Elements */}
      <div className="absolute top-10 left-10 transform rotate-[-10deg] shadow-lg p-2 bg-white rounded-lg border border-gray-300">
        <img src={mapImage} alt="Map" className="w-36" />
        <p className="text-md text-center font-semibold">Interactive Maps</p>
      </div>

      <div className="absolute top-10 right-10 transform rotate-[10deg] shadow-lg p-2 bg-white rounded-lg border border-gray-300">
        <img src= { notificationImage } alt="Reminders" className="w-30" />
        <p className="text-md text-center font-semibold">Reminders</p>
      </div>

      <div className="absolute bottom-40 left-10 transform rotate-[10deg] shadow-lg p-2 bg-white rounded-lg border border-gray-300">
        <img src={ notesImage } alt="Notes" className="w-36" />
        <p className="text-md text-center font-semibold">Write Notes</p>
      </div>

      <div className="absolute bottom-40 right-10 transform rotate-[-10deg] shadow-lg p-2 bg-white rounded-lg border border-gray-300">
        <img src={ journalImage } alt="Journaling" className="w-36" />
        <p className="text-md text-center font-semibold">Journaling</p>
      </div>
    </div>
  );
};

export default HeroSection;
