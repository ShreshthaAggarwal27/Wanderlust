import { Navigate, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EmailVerificationPage from "./pages/EmailVerificationPage";
import Dashboard from "./pages/Dashboard";
import ForgotPasswordPage from "./pages/ForgotPassword";
import ResetPasswordPage from "./pages/ResetPassword";
import CreateTrip from "./pages/CreateTrip";
import DeleteTrip from "./pages/DeleteTrip";
import UpdateTrip from "./pages/UpdateTrip";
import Analytics from "./pages/Analytics";
import MyTrips from "./pages/MyTrips";
import TripDetails from "./pages/TripDetails"
import AboutUs from "./components/AboutUs"; 
import ContactUs from "./components/ContactUs"; 
import { Toaster } from 'react-hot-toast';
import useAuthStore from "./store/authStore";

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
      <Route path="/create-trip" element=<ProtectedRoute>{<CreateTrip />}</ProtectedRoute>/>
      <Route path="/update-trip" element=<ProtectedRoute>{<UpdateTrip />}</ProtectedRoute>/>
      <Route path="/delete-trip" element=<ProtectedRoute>{<DeleteTrip />}</ProtectedRoute>/>
      <Route path="/my-trips" element=<ProtectedRoute>{<MyTrips />}</ProtectedRoute>/>
      <Route path="/analytics" element=<ProtectedRoute>{<Analytics />}</ProtectedRoute>/>
      <Route path="/my-trips/:id" element=<ProtectedRoute>{<TripDetails/>}</ProtectedRoute>/>
	    <Route path="/forgot-password" element=<RedirectAuthenticatedUser>{<ForgotPasswordPage />}</RedirectAuthenticatedUser> />
      <Route path="/reset-password" element=<RedirectAuthenticatedUser>{<ResetPasswordPage />}</RedirectAuthenticatedUser> />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/contact" element={<ContactUs />} />
    </Routes>
    <Toaster />
    </>
  );
}

export default App;
