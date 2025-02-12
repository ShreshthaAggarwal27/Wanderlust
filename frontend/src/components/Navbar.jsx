import React from 'react';
import logo from "../assets/images/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from '../../store/authStore';
import { CircleUserRound } from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate(); // React Router navigation hook

  const handleLogout = () => {
    logout();
    navigate("/"); // Redirect to login after logout
  };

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

        {/* Show Profile Icon Only When Authenticated */}
        {isAuthenticated && (
          <Link to="/dashboard">
            <CircleUserRound className="mt-3" strokeWidth={1.5} size={27} />
          </Link>
        )}

        {/* Login / Logout Button */}
        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
