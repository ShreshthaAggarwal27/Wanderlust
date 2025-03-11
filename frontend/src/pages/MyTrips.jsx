import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { FaSearch, FaEdit, FaTrash, FaMapMarkerAlt } from "react-icons/fa";
import useTripStore from "../store/tripStore"; 
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const MyTrips = () => {
  const { trips, fetchTrips, isLoading, error, deleteTrip } = useTripStore();
  const [search, setSearch] = useState("");
  const [filteredTrips, setFilteredTrips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrips(); 
  }, []);

  useEffect(() => {
    setFilteredTrips(
      trips.filter(
        (trip) =>
          trip.title.toLowerCase().includes(search.toLowerCase()) ||
          trip.destination.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, trips]);

  const handleDeleteTrip = async(id) => {
    if (window.confirm("Are you sure you want to delete this trip?")) {
      await deleteTrip(id);      
      toast.success("Trip deleted successfully!");
    }
  };

  return (
    <div>
    <Navbar />
    <Sidebar />
    <div className="ml-80 mt-25 max-w-6xl mx-auto p-6 bg-white shadow-md rounded-md">
      <h2 className="text-3xl font-bold mb-4">My Trips</h2>

      <div className="flex items-center mb-6">
        <input
          type="text"
          placeholder="Search trips by name or destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 border rounded-md"
        />
        <FaSearch className="ml-2 text-gray-500" />
      </div>

      {isLoading ? (
        <p className="text-gray-600">Loading trips...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : filteredTrips.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTrips.map((trip) => (
          <div 
            key={trip._id} 
            className="p-4 border rounded-lg shadow-md bg-white cursor-pointer"
            onClick={() => navigate(`/my-trips/${trip._id}`)} // Moved here
          >
            <h3 className="text-xl font-semibold">{trip.title}</h3>
            <p className="text-gray-600"><strong>Destination:</strong> {trip.destination}</p>
            <p className="text-gray-600"><strong>Duration:</strong> {Math.round((new Date(trip.endDate) - new Date(trip.startDate)) / (1000 * 60 * 60 * 24))} days</p>
            
            <p className={`font-bold ${new Date(trip.startDate).getTime() < Date.now() ? 
              (new Date(trip.endDate).getTime() < Date.now() ? "text-green-600" : "text-orange-500") 
              : "text-blue-600"}`}>
              {new Date(trip.startDate).getTime() < Date.now() ? 
                (new Date(trip.endDate).getTime() < Date.now() ? "Completed" : "Ongoing") 
                : "Upcoming"}
            </p>

            <div className="flex justify-between mt-4">
              <button className="bg-blue-500 text-white px-4 py-2 rounded flex items-center">
                <FaEdit className="mr-2" /> Edit
              </button>
              <button onClick={(e) => {
                  e.stopPropagation(); // Prevent click event from bubbling
                  handleDeleteTrip(trip._id);
                }} 
                className="bg-red-500 text-white px-4 py-2 rounded flex items-center">
                <FaTrash className="mr-2" /> Delete
              </button>
            </div>
          </div>
        ))}
        </div>
      ) : (
        <p className="text-gray-600">No trips found.</p>
      )}

      <div className="mt-10">
        <h3 className="text-2xl font-bold mb-4">Trip Locations</h3>
        <MapContainer center={[20, 0]} zoom={2} className="w-full h-80 rounded-md border shadow-md">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {filteredTrips.map((trip) => (
            <Marker key={trip._id} position={trip.map.startLocation}>
              <Popup>
                <strong>{trip.title}</strong>
                <p>{trip.destination}</p>
                <p><FaMapMarkerAlt className="inline" /> Start Location</p>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
    </div>
  );
};

export default MyTrips;
