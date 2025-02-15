import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { FaSearch, FaEdit, FaTrash, FaMapMarkerAlt } from "react-icons/fa";

const dummyTrips = [
  {
    id: 1,
    name: "Paris Adventure",
    destination: "Paris, France",
    days: 7,
    budget: 3000,
    expenses: 2700,
    travelNotes: "Explored Eiffel Tower and Louvre.",
    status: "Completed",
    location: [48.8566, 2.3522],
  },
  {
    id: 2,
    name: "Maldives Getaway",
    destination: "Maldives",
    days: 5,
    budget: 5000,
    expenses: 4500,
    travelNotes: "Stayed in a water villa, snorkeling experience.",
    status: "Upcoming",
    location: [3.2028, 73.2207],
  },
];

const MyTrips = () => {
  const [trips, setTrips] = useState(dummyTrips);
  const [search, setSearch] = useState("");
  const [filteredTrips, setFilteredTrips] = useState(dummyTrips);

  useEffect(() => {
    setFilteredTrips(
      trips.filter(
        (trip) =>
          trip.name.toLowerCase().includes(search.toLowerCase()) ||
          trip.destination.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, trips]);

  const handleDeleteTrip = (id) => {
    if (window.confirm("Are you sure you want to delete this trip?")) {
      setTrips(trips.filter((trip) => trip.id !== id));
      alert("Trip deleted successfully!");
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white shadow-md rounded-md">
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

      {filteredTrips.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTrips.map((trip) => (
            <div key={trip.id} className="p-4 border rounded-lg shadow-md bg-white">
              <h3 className="text-xl font-semibold">{trip.name}</h3>
              <p className="text-gray-600"><strong>Destination:</strong> {trip.destination}</p>
              <p><strong>Duration:</strong> {trip.days} days</p>
              <p><strong>Budget:</strong> ${trip.budget}</p>
              <p><strong>Expenses:</strong> ${trip.expenses}</p>
              <p><strong>Travel Notes:</strong> {trip.travelNotes}</p>
              <p className={`font-bold ${trip.status === "Completed" ? "text-green-600" : "text-blue-600"}`}>
                {trip.status}
              </p>

              <div className="flex justify-between mt-4">
                <button className="bg-blue-500 text-white px-4 py-2 rounded flex items-center">
                  <FaEdit className="mr-2" /> Edit
                </button>
                <button onClick={() => handleDeleteTrip(trip.id)} className="bg-red-500 text-white px-4 py-2 rounded flex items-center">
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
            <Marker key={trip.id} position={trip.location}>
              <Popup>
                <strong>{trip.name}</strong>
                <p>{trip.destination}</p>
                <p><FaMapMarkerAlt className="inline" /> Location</p>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default MyTrips;
