import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import CreateTrip from "./pages/CreateTrip";
import UpdateTrip from "./pages/UpdateTrip";
import DeleteTrip from "./pages/DeleteTrip";
import Analytics from "./pages/Analytics";
import MyTrips from "./pages/MyTrips";
import TravelPlans from "./pages/TravelPlans";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/create-trip" element={<CreateTrip />} />
      <Route path="/update-trip" element={<UpdateTrip />} />
      <Route path="/delete-trip" element={<DeleteTrip />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/my-trips" element={<MyTrips />} />
      <Route path="/travel-plans" element={<TravelPlans />} />
    </Routes>
  );
}

export default App;
