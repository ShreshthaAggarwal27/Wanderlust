import React from 'react';
import logo from "../assets/images/logo.png";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="fixed top-0 left-0 z-20 flex justify-between items-center w-full px-10 py-4 bg-white shadow-md">
      {/* Logo */}
      <a href="#" className="text-3xl font-bold flex items-center text-gray-700">
        <img src={logo} alt="Logo" className="w-12 mr-2" /> WanderLust
      </a>

      {/* Navigation Links */}
      <div className="flex gap-6 text-lg">
        <Link to="/" className="hover:underline mt-3">Home</Link>
        <a href="#" className="hover:underline mt-3">Features</a>
        <a href="#" className="hover:underline mt-3">About</a>
        <a href="#" className="hover:underline mt-3">Contact Us</a>
        <button onClick={() => navigate("/auth", {state: {showLogin: true}})} className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold">Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
