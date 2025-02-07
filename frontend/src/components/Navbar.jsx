import React from 'react';
import logo from "../assets/images/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 z-20 flex justify-between items-center w-full px-10 py-4 bg-white shadow-md">
      {/* Logo */}
      <Link to="/" className="text-3xl font-bold flex items-center text-gray-700">
        <img src={logo} alt="Logo" className="w-12 mr-2" /> WanderLust
      </Link>

      {/* Navigation Links */}
      <div className="flex gap-6 text-lg">
        <Link to="/" className="hover:underline mt-3">Home</Link>
        <a href="#" className="hover:underline mt-3">Features</a>
        <a href="#" className="hover:underline mt-3">About</a>
        <a href="#" className="hover:underline mt-3">Contact Us</a>
        <Link to="/login" className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold">Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
