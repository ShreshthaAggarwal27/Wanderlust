	import React, { useState, useRef, useEffect } from 'react'
	import Navbar from '../components/Navbar'
	import { useNavigate } from 'react-router-dom';
	import { motion } from 'framer-motion';
	import { useAuthStore } from '../../store/authStore';

	const EmailVerificationPage = () => {
		const [code, setCode] = useState(["", "", "", "", "", ""]);
		const inputRefs = useRef([]);
		const navigate = useNavigate();

		const {error, isLoading, verifyEmail} = useAuthStore();

		const handleChange = (index, value) => {
			const newCode = [...code];

			// Handle pasted content
			if (value.length > 1) {
				const pastedCode = value.slice(0, 6).split("");
				for (let i = 0; i < 6; i++) {
					newCode[i] = pastedCode[i] || "";
				}
				setCode(newCode);

				// Focus on the last non-empty input or the first empty one
				const lastFilledIndex = newCode.findLastIndex((digit) => digit !== "");
				const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1 : 5;
				inputRefs.current[focusIndex].focus();
			} else {
				newCode[index] = value;
				setCode(newCode);

				// Move focus to the next input field if value is entered
				if (value && index < 5) {
					inputRefs.current[index + 1].focus();
				}
			}
		}
		const handleKeyDown = (index, e) => {
			if (e.key === "Backspace" && !code[index] && index > 0) {
				inputRefs.current[index - 1].focus();
			}
		}

		const handleSubmit = async (e) => {
			e.preventDefault();
			const verificationCode = code.join("");
			try {
				await verifyEmail(verificationCode);
				navigate("/");
				toast.success("Email verified successfully");
			} catch (error) {
				console.log(error);
			}
		};

		// Auto submit when all fields are filled
		useEffect(() => {
			if (code.every((digit) => digit !== "" && !isLoading)) {
				handleSubmit(new Event("submit"));
			}
		}, [code, isLoading]);


	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 relative">
		<Navbar />

		{/* Dotted Background */}
		<div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:15px_15px] z-0"></div>

		{/* Verification Box */}
		<div className="bg-white w-full max-w-md p-8 mt-14 rounded-lg shadow-xl z-10 relative">
			<h2 className="text-2xl font-bold text-blue-500 text-center">Verify Email</h2>
			<p className='text-center text-gray-600 mb-6'>Enter the 6-digit code sent to your email address.</p>
			<form onSubmit={handleSubmit} className='space-y-6'>
						<div className='flex justify-between'>
							{code.map((digit, index) => (
								<input
									key={index}
									ref={(el) => (inputRefs.current[index] = el)}
									type='text'
									maxLength='6'
									value={digit}
									onChange={(e) => handleChange(index, e.target.value)}
									onKeyDown={(e) => handleKeyDown(index, e)}
									className='w-12 h-12 text-center text-2xl font-bold bg-gray-200 border-2 border-gray-400 rounded-lg focus:border-blue-500 focus:outline-none'
								/>
							))}
						</div>
						{error && <p className='text-red-500 font-semibold mt-2'>{error}</p>}
						<motion.button
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							type='submit'
							disabled={isLoading || code.some((digit) => !digit)}
							className='w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:from-blue-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500'
						>
							{isLoading ? "Verifying..." : "Verify Email"}
						</motion.button>
						<motion.button
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							onClick={() => navigate("/signup")} 
							className='w-full bg-gray-300 py-3 px-4 rounded-lg shadow-lg hover:from-gray-600 hover:to-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500'
						>
							Go back to SignUp
						</motion.button>

					</form>
		</div>
		</div>
	)
	}

	export default EmailVerificationPage