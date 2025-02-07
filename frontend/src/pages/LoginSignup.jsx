import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FaFacebookF, FaGoogle, FaLinkedinIn } from "react-icons/fa";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

const LoginSignup = () => {
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(true);

  // Use state from navigation if available
  useEffect(() => {
    if (location.state?.showLogin !== undefined) {
      setIsLogin(location.state.showLogin);
    }
  }, [location.state]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
    <Navbar />
      <div className="bg-white w-full max-w-4xl rounded-lg shadow-lg flex overflow-hidden">
        
        {/* Left Section */}
        <div className={`w-1/2 p-10 text-white bg-blue-500 flex flex-col justify-center ${isLogin ? "block" : "hidden"}`}>
          <h2 className="text-3xl font-bold">Welcome Back!</h2>
          <p className="mt-2">To keep connected with us, please login with your personal info.</p>
          <button
            onClick={() => setIsLogin(false)}
            className="mt-6 border-2 border-white px-6 py-2 rounded-full hover:bg-white hover:text-blue-500 transition"
          >
            SIGN IN
          </button>
        </div>

        {/* Right Section */}
        <div className={`w-1/2 p-10 text-white bg-blue-500 flex flex-col justify-center ${isLogin ? "hidden" : "block"}`}>
          <h2 className="text-3xl font-bold">Hello, Friend!</h2>
          <p className="mt-2">Enter your details to start your journey with us.</p>
          <button
            onClick={() => setIsLogin(true)}
            className="mt-6 border-2 border-white px-6 py-2 rounded-full hover:bg-white hover:text-blue-500 transition"
          >
            SIGN UP
          </button>
        </div>

        {/* Form Section */}
        <div className="w-1/2 p-10 flex flex-col justify-center bg-white">
          <h2 className="text-2xl font-bold text-blue-500">
            {isLogin ? "Login" : "Create Account"}
          </h2>

          {/* Social Login */}
          <div className="flex gap-4 mt-4">
            <button className="p-2 bg-gray-200 rounded-full hover:bg-gray-300">
              <FaFacebookF className="text-blue-500" />
            </button>
            <button className="p-2 bg-gray-200 rounded-full hover:bg-gray-300">
              <FaGoogle className="text-blue-500" />
            </button>
            <button className="p-2 bg-gray-200 rounded-full hover:bg-gray-300">
              <FaLinkedinIn className="text-blue-500" />
            </button>
          </div>

          <p className="mt-4 text-gray-500 text-sm">or use your email:</p>

          {/* Form Fields */}
          <form>
            {!isLogin && (
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            )}
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 mt-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 mt-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button type="submit" className="w-full bg-blue-500 text-white py-2 mt-4 rounded-md hover:bg-blue-600">
              {isLogin ? "SIGN IN" : "SIGN UP"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
