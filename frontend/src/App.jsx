import { Navigate, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EmailVerificationPage from "./pages/EmailVerificationPage";
import Dashboard from "./pages/Dashboard";
import ForgotPasswordPage from "./pages/ForgotPassword";
import ResetPasswordPage from "./pages/ResetPassword";
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from "../store/authStore";

const ProtectedRoute = ({ children }) => {
	const { isAuthenticated, user } = useAuthStore();

	if (!isAuthenticated) {
		return <Navigate to='/login' replace />;
	}

	if (!user.isVerified) {
		return <Navigate to='/verify-email' replace />;
	}

	return children;
};

// redirect authenticated users to the home page
const RedirectAuthenticatedUser = ({ children }) => {
	const { isAuthenticated, user } = useAuthStore();

	if (isAuthenticated && user.isVerified) {
		return <Navigate to='/' replace />;
	}

	return children;
};

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element=<RedirectAuthenticatedUser>{<Login />}</RedirectAuthenticatedUser>/>
      <Route path="/signup" element=<RedirectAuthenticatedUser>{<Signup />}</RedirectAuthenticatedUser> />
      <Route path="/verify-email" element={<EmailVerificationPage />} />
      <Route path="/dashboard" element=<ProtectedRoute>{<Dashboard />}</ProtectedRoute>/>
	  <Route path="/forgot-password" element=<RedirectAuthenticatedUser>{<ForgotPasswordPage />}</RedirectAuthenticatedUser> />
      <Route path="/reset-password" element=<RedirectAuthenticatedUser>{<ResetPasswordPage />}</RedirectAuthenticatedUser> />
    </Routes>
    <Toaster />
    </>
  );
}

export default App;
