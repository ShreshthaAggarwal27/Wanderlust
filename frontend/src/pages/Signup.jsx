import React from "react";
import { FcGoogle } from "react-icons/fc";
import { LuCircleUserRound } from "react-icons/lu";
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Loader } from "lucide-react";
import PasswordStrengthMeter from "../components/passwordStrengthMeter";
import { useAuthStore } from "../../store/authStore";

const Signup = () => {
  const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();
  const { signup, error, isLoading } = useAuthStore();


	const handleSignUp = async (e) => {
		e.preventDefault();

    try {
      await signup(email, password, name);
      navigate("/verify-email");
    } catch (error) {
      
    }

	};
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 relative">
      <Navbar />

      {/* Dotted Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:15px_15px] z-0"></div>

      {/* Signup Box */}
      <div className="bg-white w-full max-w-md p-8 mt-14 rounded-lg shadow-xl z-10 relative">
        <h2 className="text-2xl font-bold text-blue-500 text-center">Create Account</h2>

        {/* Social Signup */}
        <div className="flex justify-center mt-6">
          <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white shadow-md w-full md:w-2/3 rounded-full hover:bg-gray-200 font-medium">
            <FcGoogle className="text-xl" />
            <span>Sign up with Google</span>
          </button>
        </div>

        <p className="mt-4 text-center text-gray-500 text-sm">or use your email:</p>

        {/* Form Fields */}
        <form onSubmit={handleSignUp}>
          {/* Name Field */}
          <div className="mt-3">
            <div className="relative">
              <LuCircleUserRound className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Enter your Full Name"
                className="w-full px-4 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>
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
          {error && <p className="text-red-500 font-semibold mt-2">{error}</p>}
          {/* Password Strength */}
					<PasswordStrengthMeter password={password} />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 mt-8 rounded-md hover:bg-blue-600"
            disabled={isLoading}
          >
            {isLoading ? <Loader className="animate-spin mx-auto" size={24} /> : "SIGN UP"}
          </button>
        </form>

        <p className="mt-4 text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
