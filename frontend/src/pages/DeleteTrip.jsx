import React, { useState, useEffect } from "react";
import useTripStore from "../store/tripStore";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const DeleteTrip = () => {
  const { trips, fetchTrips, isLoading, error, deleteTrip } = useTripStore();
  const [selectedTripId, setSelectedTripId] = useState("");
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  // Handle trip selection
  const handleTripSelection = (event) => {
    setSelectedTripId(event.target.value);
  };

  // Handle delete confirmation
  const handleDelete = async (e) => {
    e.preventDefault();
    if (!selectedTripId) {
      alert("Please select a trip to delete.");
      return;
    }

    await deleteTrip(selectedTripId);
    setShowModal(false);
    alert("Trip deleted successfully!");
    navigate("/my-trips");
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div>
      <Navbar />
      <Sidebar />
    <div className="ml-140 mt-25 max-w-2xl mx-auto bg-white p-6 shadow-md rounded-md mt-10">
      <h2 className="text-2xl font-bold mb-4">Delete a Trip</h2>

      {/* Select Trip Dropdown */}
      <label className="block font-semibold mb-2">Select a Trip to Delete:</label>
      <select
        className="w-full p-2 border rounded-md mb-4"
        onChange={handleTripSelection}
        value={selectedTripId}
      >
        <option value="">-- Choose a Trip --</option>
        {(trips || []).map((trip) => (
          <option key={trip._id} value={trip._id}>
            {trip.title} - {trip.destination}
          </option>
        ))}
      </select>

      {/* Delete Button */}
      <button
        onClick={() => setShowModal(true)}
        disabled={!selectedTripId}
        className={`w-full py-2 rounded-md text-white ${
          selectedTripId ? "bg-red-500 hover:bg-red-600" : "bg-gray-300 cursor-not-allowed"
        }`}
      >
        Delete Trip
      </button>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h3 className="text-lg font-bold mb-2">Are you sure?</h3>
            <p className="text-gray-600 mb-4">This action cannot be undone.</p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
              >
                Yes, Delete
              </button>
              <button onClick={() => setShowModal(false)} className="bg-gray-300 px-4 py-2 rounded-md">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default DeleteTrip;
