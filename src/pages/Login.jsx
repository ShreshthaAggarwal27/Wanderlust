import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import Navbar from "../components/Navbar";

const Login = ({ setIsLogin }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.showLogin !== undefined) {
      setIsLogin(location.state.showLogin);
    }
  }, [location.state, setIsLogin]);

  // Temporary login function (bypassing backend)
  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard"); // Redirect to dashboard after login
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 relative">
      <Navbar />

      {/* Dotted Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:15px_15px] z-0"></div>

      {/* Login Box */}
      <div className="bg-white w-full max-w-md p-8 pt-12 mt-8 rounded-lg shadow-lg z-10 relative">
        <h2 className="text-2xl font-bold text-blue-500 text-center">Login</h2>

        {/* Social Login */}
        <div className="flex justify-center mt-6">
          <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white shadow-md w-full rounded-full hover:bg-gray-200 font-medium">
            <FcGoogle className="text-xl" />
            <span>Login with Google</span>
          </button>
        </div>

        <p className="mt-4 text-center text-gray-500 text-sm">or use your email:</p>

        {/* Form Fields */}
        <form onSubmit={handleLogin}>
          {/* Email Field */}
          <div className="mt-3">
            <label className="block text-sm font-medium text-gray-600">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password Field */}
          <div className="mt-3">
            <label className="block text-sm font-medium text-gray-600">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 mt-4 rounded-md hover:bg-blue-600"
          >
            LOGIN
          </button>
        </form>

        <p className="mt-4 text-sm text-center">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-500 font-semibold">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
