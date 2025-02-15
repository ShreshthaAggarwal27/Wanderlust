import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const dummyTrips = [
  { id: 1, name: "Paris Adventure", destination: "Paris", startDate: "2025-06-01", endDate: "2025-06-10", budget: 2000 },
  { id: 2, name: "Beach Getaway", destination: "Maldives", startDate: "2025-07-15", endDate: "2025-07-25", budget: 3000 },
  { id: 3, name: "Mountain Trek", destination: "Himalayas", startDate: "2025-08-10", endDate: "2025-08-20", budget: 1500 },
];

const UpdateTrip = () => {
  const [trips, setTrips] = useState(dummyTrips);
  const [selectedTripId, setSelectedTripId] = useState("");
  const [tripData, setTripData] = useState(null);
  const navigate = useNavigate();

  // Handle trip selection
  const handleTripSelection = (event) => {
    const tripId = event.target.value;
    setSelectedTripId(tripId);
    const trip = trips.find((t) => t.id === parseInt(tripId));
    setTripData(trip);
  };

  // Handle input changes
  const handleChange = (e) => {
    setTripData({ ...tripData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tripData.name || !tripData.destination || !tripData.startDate || !tripData.endDate || !tripData.budget) {
      alert("Please fill in all fields");
      return;
    }

    const updatedTrips = trips.map((t) => (t.id === tripData.id ? tripData : t));
    setTrips(updatedTrips);
    alert("Trip updated successfully!");
    navigate("/my-trips"); // Redirect after updating
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 shadow-md rounded-md mt-10">
      <h2 className="text-2xl font-bold mb-4">Update Trip</h2>

      {/* Select Trip Dropdown */}
      <label className="block font-semibold mb-2">Select a Trip:</label>
      <select className="w-full p-2 border rounded-md mb-4" onChange={handleTripSelection} value={selectedTripId}>
        <option value="">-- Choose a Trip --</option>
        {trips.map((trip) => (
          <option key={trip.id} value={trip.id}>
            {trip.name} - {trip.destination}
          </option>
        ))}
      </select>

      {/* Show Form Only If a Trip is Selected */}
      {tripData && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block font-semibold">Trip Name:</label>
          <input
            type="text"
            name="name"
            value={tripData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
          />

          <label className="block font-semibold">Destination:</label>
          <input
            type="text"
            name="destination"
            value={tripData.destination}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
          />

          <label className="block font-semibold">Start Date:</label>
          <input
            type="date"
            name="startDate"
            value={tripData.startDate}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
          />

          <label className="block font-semibold">End Date:</label>
          <input
            type="date"
            name="endDate"
            value={tripData.endDate}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
          />

          <label className="block font-semibold">Budget ($):</label>
          <input
            type="number"
            name="budget"
            value={tripData.budget}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
          />

          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-md mt-4">
            Update Trip
          </button>
        </form>
      )}
    </div>
  );
};

export default UpdateTrip;
