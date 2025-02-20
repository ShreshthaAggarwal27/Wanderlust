import React, { useState } from "react";
import logo from "../assets/images/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { CircleUserRound, Bell } from "lucide-react";

const Navbar = ({ username }) => {
  const [ isDropdownOpen, setDropdownOpen ] = useState(false);
  const { isAuthenticated, logout, user } = useAuthStore();
  const navigate = useNavigate(); // React Router navigation hook

  const handleLogout = () => {
    logout();
    navigate("/"); // Redirect to home after logout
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

        {/* Authenticated User Section */}
        {isAuthenticated ? (
          <div className="relative flex items-center gap-4 mt-3">
          <Bell className="text-gray-700 cursor-pointer hover:text-blue-500" strokeWidth={1.5} size={27} />
            

            {/* User Dropdown */}
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setDropdownOpen(!isDropdownOpen)}
            >
              <CircleUserRound className="text-gray-700 hover:text-blue-500" strokeWidth={1.5} size={27} />
              <span className="font-semibold text-gray-700">{user.name || "User"}</span>
            </div>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-55
               w-48 bg-white shadow-lg rounded-lg overflow-hidden border">
                <Link to="/dashboard" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  My Profile
                </Link>
                <Link to="/my-trips" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  My Trips
                </Link>
                <Link to="/settings" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Settings
                </Link>
                <button
                  className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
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
