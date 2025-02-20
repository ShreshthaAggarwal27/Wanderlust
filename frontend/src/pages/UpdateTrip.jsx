import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import useTripStore from "../store/tripStore";

const UpdateTrip = () => {
  const { trips, isLoading, error, fetchTrips, updateTrip } = useTripStore();
  const [selectedTripId, setSelectedTripId] = useState("");
  const [tripData, setTripData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrips();
  }, []);

  const handleTripSelection = (event) => {
    const tripId = event.target.value;
    setSelectedTripId(tripId);
    const trip = trips.find((t) => t._id === tripId);
    setTripData(trip);
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setTripData({
      ...tripData,
      [name]: type === "number" ? parseFloat(value) || "" : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!tripData.title || !tripData.destination || !tripData.startDate || !tripData.endDate) {
      alert("Please fill in all fields");
      return;
    }

    await updateTrip(tripData._id, tripData);
    alert("Trip updated successfully!");
    navigate("/my-trips");
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div>
      <Navbar />
      <Sidebar />
      <div className="ml-140 mt-25 max-w-xl mx-auto bg-white p-6 shadow-md rounded-md">
        <h2 className="text-2xl font-bold mb-4">Update Trip</h2>

        <label className="block font-semibold mb-2">Select a Trip:</label>
        <select className="w-full p-2 border rounded-md mb-4" onChange={handleTripSelection} value={selectedTripId}>
          <option value="">-- Choose a Trip --</option>
          {trips.map((trip) => (
            <option key={trip._id} value={trip._id}>
              {trip.title} - {trip.destination}
            </option>
          ))}
        </select>

        {tripData && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block font-semibold">Trip Name:</label>
            <input
              type="text"
              name="title"
              value={tripData.title}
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

            <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-md mt-4">
              Update Trip
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default UpdateTrip;
