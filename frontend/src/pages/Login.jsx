import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { motion } from "framer-motion";
import { Loader } from "lucide-react";

const Login = ({ setIsLogin }) => {
  const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
  const navigate = useNavigate();

	const { login, isLoading, error } = useAuthStore();

	const handleLogin = async (e) => {
		e.preventDefault();
    try{
      await login(email, password);
      navigate("/dashboard");
    }
    catch(error){
      console.log(error);
    }
	};


  useEffect(() => {
    if (location.state?.showLogin !== undefined) {
      setIsLogin(location.state.showLogin);
    }
  }, [location.state, setIsLogin]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 relative">
      <Navbar />

      {/* Dotted Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:15px_15px] z-0"></div>

      {/* Login Box */}
      <div className="bg-white w-full max-w-md p-8 mt-14 rounded-lg shadow-xl z-10 relative">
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
            <div className="relative">
              <MdOutlineEmail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
						    onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="mt-3">
            <div className="relative">
              <RiLockPasswordLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
						    onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <p className="mt-4 text-sm">
            <Link to="/forgot-password" className="text-blue-500 font-semibold">
              Forget Password?
            </Link>
          </p>
          {error && <p className='text-red-500 font-semibold mb-2'>{error}</p>}

          {/* Submit Button */}
          <motion.button
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
						className='w-full mt-4 py-3 px-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg shadow-lg hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
						type='submit'
						disabled={isLoading}
					>
						{isLoading ? <Loader className='w-6 h-6 animate-spin  mx-auto' /> : "Login"}
					</motion.button>
        </form>

        <p className="mt-4 text-sm text-center">
          Don't have an account? {" "}
          <Link to="/signup" className="text-blue-500 font-semibold">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
